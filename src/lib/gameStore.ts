import crypto from 'crypto';
import os from 'os';
import { BUZZER_PROMPTS, QUESTION_BANK, buildRaceDeck, defaultLapName, type HydratedDeckQuestion } from './questions';
import type {
  BuzzerBuzzEntry,
  BuzzerLogEntry,
  BuzzerStep,
  FastestLap,
  FastestSplit,
  LapCompletion,
  LapConfig,
  LapKind,
  PlayerQuestionFeedback,
  PublicState,
  RaceEvent,
  RacePhase,
  SanitizedQuestion,
  StandingRow
} from './types';

const PIT_DURATION_MS = 3000;
const LIGHT_STEP_MS = 850;
const BZ_LEAD_MS = 3000;
const MAX_RACERS = 150;
const MAX_MESSAGE_LEN = 72;

/* ---------- Name cleaning, 3-letter code generation, and moderation ---------- */
const BAD_WORDS = [
  'idiot', 'stupid', 'damn', 'crap', 'dumb', 'loser', 'suck', 'shit', 'fuck', 'bitch',
  'bastard', 'slut', 'whore', 'dick', 'cunt', 'porn', 'nazi', 'retard', 'chutiya',
  'bhosd', 'madarch', 'behench', 'bhench', 'gandu', 'randi', 'harami', 'kamina', 'lund'
];
const BAD_CODES = new Set([
  'ASS', 'FUK', 'FUC', 'FCK', 'SEX', 'KKK', 'CUM', 'TIT', 'DIK', 'DIC', 'WTF', 'FAP',
  'PIS', 'NIG', 'NAZ', 'POO', 'PEE', 'BUM', 'HOE', 'SUX', 'XXX', 'GAN', 'LUN', 'BSD',
  'MCB', 'BKL', 'CHU'
]);
const RESERVED_NAMES = new Set([
  'admin', 'administrator', 'host', 'moderator', 'mod', 'gdg', 'gdgnoida', 'racecontrol',
  'racedirector', 'official', 'organiser', 'organizer', 'system', 'fcube', 'f3', 'null',
  'undefined', 'anonymous', 'everyone', 'nobody'
]);
const LEET: Record<string, string> = {
  '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b',
  '@': 'a', '$': 's', '!': 'i', '|': 'l'
};

const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[æÆ]/g, 'ae')
    .replace(/[øØ]/g, 'o')
    .replace(/[łŁ]/g, 'l')
    .replace(/[đĐ]/g, 'd');

function cleanName(raw: string): string {
  const s = String(raw || '')
    .normalize('NFC')
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u20E3/gu, '')
    .replace(/[<>{}\[\]\\\/`"^~|*=+#%&;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .replace(/[^\p{L}\p{N}.]+$/u, '');
  return Array.from(s).slice(0, 18).join('').trim();
}

const latinOf = (s: string) => fold(s).toUpperCase().replace(/[^A-Z]/g, '');
const nameKey = (s: string) => fold(cleanName(s)).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

function isBadName(n: string): boolean {
  const s = fold(n)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .replace(/[0134578@$!|]/g, (c) => LEET[c] || c);
  const toks = s.split(/[^a-z]+/).filter(Boolean);
  const cand = [...toks];
  let run = '';
  toks.forEach((t) => {
    if (t.length === 1) run += t;
    else {
      if (run.length > 2) cand.push(run);
      run = '';
    }
  });
  if (run.length > 2) cand.push(run);
  if (toks.length > 1) cand.push(toks.join(''));
  const END = /^(s|es|y|ty|ie|er|ers|ed|ing|head|face|hole|bag|ass|lord|bot|boy|girl|king|queen)$/;
  return cand.some((t) =>
    BAD_WORDS.some((w) => t === w || (t.startsWith(w) && (w.length >= 6 || END.test(t.slice(w.length)))))
  );
}

function tidyCase(s: string): string {
  if (s.length > 3 && (s === s.toLowerCase() || s === s.toUpperCase())) {
    return s.toLowerCase().replace(/(^|[\s\-'’])(\p{L})/gu, (_, a, c) => a + c.toUpperCase());
  }
  return s;
}

function generateDriverCode(rawName: string, used: Set<string>): string {
  const L = latinOf(rawName);
  const base = (L + 'XXX').slice(0, 3);
  const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const ok = (c: string) => !used.has(c) && !BAD_CODES.has(c);
  if (ok(base)) return base;
  for (const c of new Set((L.slice(3) + alpha).split(''))) {
    const k = base.slice(0, 2) + c;
    if (ok(k)) return k;
  }
  for (const m of alpha) {
    for (const c of alpha) {
      const k = base[0] + m + c;
      if (ok(k)) return k;
    }
  }
  return crypto.randomBytes(2).toString('hex').toUpperCase().slice(0, 3);
}

function validateAndFormatName(
  raw: string,
  players: Record<string, PlayerRecord>,
  exceptId?: string
): { ok: true; name: string; code: string; held: boolean } | { ok: false; msg: string } {
  const name = tidyCase(cleanName(raw));
  if (!name) {
    return {
      ok: false,
      msg: String(raw || '').trim() ? 'Use letters, not just emoji or symbols.' : 'Enter your name to join the grid.'
    };
  }
  const L = latinOf(name);
  if (!L.length) {
    return { ok: false, msg: 'Add your name in English letters too so we can create your 3-letter code.' };
  }
  if (L.length < 2) {
    return { ok: false, msg: 'At least 2 letters, please.' };
  }
  const key = nameKey(name);
  if (RESERVED_NAMES.has(key)) {
    return { ok: false, msg: 'That name is reserved. Pick another.' };
  }
  const activePlayers = Object.values(players).filter((p) => !p.removed && p.id !== exceptId);
  if (activePlayers.some((p) => nameKey(p.name) === key)) {
    return { ok: false, msg: `${name} is already on the grid.` };
  }
  const usedCodes = new Set(activePlayers.map((p) => p.code));
  return {
    ok: true,
    name,
    code: generateDriverCode(name, usedCodes),
    held: isBadName(name)
  };
}

interface PlayerRecord {
  id: string;
  name: string;
  code: string;
  held: boolean;
  removed: boolean;
  gridPos: number;
  currentIndex: number;
  questionStartedAt: number;
  lapStartedAt: number;
  lastCorrectAt: number;
  pitUntil: number;
  pitCount: number;
  eliminatedOptions: number[];
  lockedOrderHints: number[];
  completedLaps: LapCompletion[];
  bestSplitMs: number | null;
  finishRank: number | null;
  dnf: boolean;
  finishedAt: number | null;
  racePoints: number;
  buzzerScore: number;
  prevPos: number;
  arrow: number;
  arrowUntil: number;
}

export interface InternalGameState {
  phase: RacePhase;
  lapsConfig: Required<LapConfig>[];
  deck: HydratedDeckQuestion[];
  buzzerEnabled: boolean;
  players: Record<string, PlayerRecord>;
  playerOrder: string[];
  finishCount: number;
  lightsLit: number;
  lightsStartedAt: number | null;
  raceStartTime: number | null;
  raceEndTime: number | null;
  pausedAt: number | null;
  totalPausedMs: number;
  broadcastMessage: { text: string; sentAt: number } | null;
  events: RaceEvent[];
  fastestSplit: FastestSplit | null;
  fastestLap: (FastestLap & { perQMs: number }) | null;
  buzzer: {
    ran: boolean;
    step: BuzzerStep;
    stepStartedAt: number;
    promptIndex: number;
    promptCount: number;
    pts: number;
    wrongPenalty: number;
    open: boolean;
    openedAt: number | null;
    winnerId: string | null;
    buzzTimeMs: number | null;
    buzzes: { id: string; timeMs: number }[];
    outIds: string[];
    eligibleIds: string[];
    swappedIds: string[];
    awarded: { id: string; pts: number } | null;
    pointsAwarded: boolean;
    log: BuzzerLogEntry[];
  };
}

type SseListener = (payload: string) => void;

interface GlobalStoreContainer {
  state: InternalGameState;
  timers: ReturnType<typeof setTimeout>[];
  listeners: Set<SseListener>;
}

const globalForF3 = globalThis as unknown as { __f3Store?: GlobalStoreContainer };

function defaultLapsConfig(): Required<LapConfig>[] {
  return [
    { name: 'The Straights', kind: 'words', count: 10 },
    { name: 'The Sectors', kind: 'picture', count: 10 },
    { name: 'Twisty Turns', kind: 'order', count: 5 }
  ];
}

function createInitialState(
  lapsConfig: Required<LapConfig>[] = defaultLapsConfig(),
  buzzerEnabled = false,
  buzzerSettings?: { promptCount?: number; pts?: number; wrongPenalty?: number }
): InternalGameState {
  const promptCount = Math.max(
    1,
    Math.min(BUZZER_PROMPTS.length, buzzerSettings?.promptCount ?? 4)
  );
  const pts = buzzerSettings?.pts ?? 10;
  const wrongPenalty = buzzerSettings?.wrongPenalty ?? 0;

  return {
    phase: 'ready',
    lapsConfig,
    deck: buildRaceDeck(lapsConfig),
    buzzerEnabled,
    players: {},
    playerOrder: [],
    finishCount: 0,
    lightsLit: 0,
    lightsStartedAt: null,
    raceStartTime: null,
    raceEndTime: null,
    pausedAt: null,
    totalPausedMs: 0,
    broadcastMessage: null,
    events: [],
    fastestSplit: null,
    fastestLap: null,
    buzzer: {
      ran: false,
      step: 'intro',
      stepStartedAt: Date.now(),
      promptIndex: 0,
      promptCount,
      pts,
      wrongPenalty,
      open: false,
      openedAt: null,
      winnerId: null,
      buzzTimeMs: null,
      buzzes: [],
      outIds: [],
      eligibleIds: [],
      swappedIds: [],
      awarded: null,
      pointsAwarded: false,
      log: []
    }
  };
}

function getStore(): GlobalStoreContainer {
  if (!globalForF3.__f3Store) {
    globalForF3.__f3Store = {
      state: createInitialState(),
      timers: [],
      listeners: new Set()
    };
  }
  return globalForF3.__f3Store;
}

function clearTimers(store: GlobalStoreContainer) {
  for (const t of store.timers) clearTimeout(t);
  store.timers = [];
}

export function getGameStateSnapshot() {
  return getStore().state;
}

export function setGameStateSnapshot(state: InternalGameState) {
  const store = getStore();
  clearTimers(store);
  store.state = state;
}

export function createInitialGameState() {
  return createInitialState();
}

export function advanceTimedTransitions() {
  const store = getStore();
  const { state } = store;
  const now = Date.now();

  if (state.phase === 'lights' && state.lightsStartedAt !== null) {
    const elapsed = Math.max(0, now - state.lightsStartedAt);
    if (elapsed >= 5 * LIGHT_STEP_MS + 750) {
      const startAt = state.lightsStartedAt + 5 * LIGHT_STEP_MS + 750;
      state.lightsLit = 0;
      state.phase = 'racing';
      state.raceStartTime = startAt;
      state.pausedAt = null;
      state.totalPausedMs = 0;
      for (const player of activePlayersList(state)) {
        player.questionStartedAt = startAt;
        player.lapStartedAt = startAt;
      }
      pushEvent(state, 'LIGHTS OUT! Race underway', 'success');
      notifyListeners(store);
    } else {
      const lightsLit = Math.min(5, Math.floor(elapsed / LIGHT_STEP_MS));
      if (lightsLit !== state.lightsLit) {
        state.lightsLit = lightsLit;
        notifyListeners(store);
      }
    }
  }

  if (
    state.phase === 'buzzer' &&
    state.buzzer.step === 'count' &&
    now - state.buzzer.stepStartedAt >= BZ_LEAD_MS
  ) {
    const openedAt = state.buzzer.stepStartedAt + BZ_LEAD_MS;
    state.buzzer.step = 'open';
    state.buzzer.stepStartedAt = openedAt;
    state.buzzer.open = true;
    state.buzzer.openedAt = openedAt;
    pushEvent(state, 'BUZZERS OPEN!', 'success');
    notifyListeners(store);
  }
}

function notifyListeners(store: GlobalStoreContainer) {
  if (store.listeners.size === 0) return;
  const payload = `event: tick\ndata: ${JSON.stringify({ serverTime: Date.now(), phase: store.state.phase })}\n\n`;
  for (const send of store.listeners) {
    try {
      send(payload);
    } catch {
      store.listeners.delete(send);
    }
  }
}

export function subscribeEvents(listener: SseListener): () => void {
  const store = getStore();
  store.listeners.add(listener);
  return () => {
    store.listeners.delete(listener);
  };
}

export function getLanIPv4(): string {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    const entries = nets[name] || [];
    for (const net of entries) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
}

function pushEvent(state: InternalGameState, text: string, tone: RaceEvent['tone'] = 'neutral') {
  const sec = getClockSeconds(state).toFixed(1);
  state.events.unshift({
    id: crypto.randomUUID().slice(0, 8),
    timeOffsetSec: sec,
    text,
    tone
  });
  if (state.events.length > 14) {
    state.events.length = 14;
  }
}

function activePlayersList(state: InternalGameState): PlayerRecord[] {
  return Object.values(state.players).filter((p) => !p.removed);
}

function getEffectiveNow(state: InternalGameState): number {
  return state.pausedAt || state.raceEndTime || Date.now();
}

function getClockSeconds(state: InternalGameState): number {
  if (state.phase === 'ready' || state.phase === 'grid_open' || state.phase === 'lights') {
    return 0;
  }
  if (state.raceStartTime === null) return 0;
  const end = getEffectiveNow(state);
  return Math.max(0, (end - state.raceStartTime - state.totalPausedMs) / 1000);
}

function compareRaceOrder(a: PlayerRecord, b: PlayerRecord): number {
  if (a.finishRank !== null && b.finishRank !== null) {
    return a.finishRank - b.finishRank;
  }
  if (a.finishRank !== null) return -1;
  if (b.finishRank !== null) return 1;

  if (b.currentIndex !== a.currentIndex) {
    return b.currentIndex - a.currentIndex;
  }
  if (a.lastCorrectAt !== b.lastCorrectAt) {
    return a.lastCorrectAt - b.lastCorrectAt;
  }
  if (a.pitCount !== b.pitCount) {
    return a.pitCount - b.pitCount;
  }
  return a.gridPos - b.gridPos;
}

function computeStandings(state: InternalGameState): StandingRow[] {
  const list = activePlayersList(state);
  const now = Date.now();
  const effectiveNow = getEffectiveNow(state);
  const preRace = state.phase === 'ready' || state.phase === 'grid_open' || state.phase === 'lights';
  const useBuzzerRank =
    state.buzzer.ran &&
    (state.phase === 'podium' || (state.phase === 'buzzer' && state.buzzer.step === 'done'));

  const sorted = [...list].sort((a, b) => {
    if (preRace) return a.gridPos - b.gridPos;
    if (useBuzzerRank) {
      const aElig = state.buzzer.eligibleIds.includes(a.id);
      const bElig = state.buzzer.eligibleIds.includes(b.id);
      if (aElig && !bElig) return -1;
      if (!aElig && bElig) return 1;
      if (aElig && bElig && b.buzzerScore !== a.buzzerScore) {
        return b.buzzerScore - a.buzzerScore;
      }
    }
    return compareRaceOrder(a, b);
  });

  const totalQ = state.deck.length;
  return sorted.map((p, idx) => {
    const np = idx + 1;
    if (!preRace && p.prevPos !== np) {
      p.arrow = Math.sign(p.prevPos - np);
      p.arrowUntil = now + 3500;
      p.prevPos = np;
    }
    const arrow = !preRace && p.arrowUntil > now ? p.arrow : 0;

    const inPit = state.phase === 'racing' && p.pitUntil > now;
    const pitRemainingMs = p.pitUntil > effectiveNow ? Math.max(0, p.pitUntil - effectiveNow) : 0;
    const currentQ = state.deck[p.currentIndex];
    const lap =
      p.finishRank !== null
        ? state.lapsConfig.length
        : currentQ
          ? currentQ.lap
          : state.lapsConfig.length;
    const finishTimeMs =
      p.finishedAt && state.raceStartTime !== null
        ? Math.max(0, p.finishedAt - state.raceStartTime - state.totalPausedMs)
        : null;
    const lastCorrectAtMs =
      p.lastCorrectAt && state.raceStartTime !== null
        ? Math.max(0, p.lastCorrectAt - state.raceStartTime)
        : 0;

    return {
      pos: np,
      id: p.id,
      code: p.code,
      name: p.name,
      held: p.held,
      gridPos: p.gridPos,
      currentIndex: p.currentIndex,
      totalQuestions: totalQ,
      lap,
      inPit: state.phase === 'racing' ? inPit : pitRemainingMs > 0,
      pitRemainingMs,
      pitCount: p.pitCount,
      finished: p.finishRank !== null,
      dnf: p.dnf,
      finishRank: p.finishRank,
      finishTimeMs,
      lastCorrectAtMs,
      bestSplitMs: p.bestSplitMs,
      buzzerScore: p.buzzerScore,
      racePoints: p.racePoints || 0,
      totalScore: state.buzzer.ran ? p.buzzerScore : (p.racePoints || 0) + p.buzzerScore,
      eligibleForBuzzer: state.buzzer.eligibleIds.includes(p.id),
      arrow
    };
  });
}

function sanitizeQuestionForPlayer(
  q: HydratedDeckQuestion | undefined,
  player: PlayerRecord
): SanitizedQuestion | null {
  if (!q) return null;
  const base: SanitizedQuestion = {
    instanceId: q.instanceId,
    lap: q.lap,
    lapName: q.lapName,
    lapKind: q.lapKind,
    type: q.type,
    prompt: q.prompt
  };
  if (q.type === 'picture' && q.svg) {
    base.svg = q.svg;
  }
  if (q.type === 'picture' && q.image) {
    base.image = q.image;
    base.imageAlt = q.imageAlt;
  }
  if (q.type === 'order' && q.shuffledItems && q.items) {
    base.shuffledItems = q.shuffledItems.map((entry, idx) => ({
      displayIndex: idx,
      label: entry.label
    }));
    base.lockedHints = (player.lockedOrderHints || []).map((slotIdx) => {
      const displayIdx = q.shuffledItems!.findIndex((e) => e.canonicalIndex === slotIdx);
      return {
        slotIndex: slotIdx,
        displayIndex: displayIdx,
        label: q.items![slotIdx]
      };
    });
  } else {
    base.options = q.options;
    base.eliminatedOptions = player.eliminatedOptions || [];
  }
  return base;
}

function getPlayerBuzzerStatus(
  state: InternalGameState,
  playerId: string
): { status: 'idle' | 'answer' | 'queue' | 'out'; queuePos: number | null } {
  const b = state.buzzer;
  if (b.outIds.includes(playerId)) return { status: 'out', queuePos: null };
  if (b.winnerId === playerId) return { status: 'answer', queuePos: null };
  const activeQueue = b.buzzes.filter((z) => !b.outIds.includes(z.id));
  const qIdx = activeQueue.findIndex((z) => z.id === playerId);
  if (qIdx >= 0) return { status: 'queue', queuePos: qIdx + 1 };
  return { status: 'idle', queuePos: null };
}

export function buildPublicState(
  playerId: string | null = null,
  role = 'public',
  includePlayerQuestion = true
): PublicState {
  advanceTimedTransitions();
  const { state } = getStore();
  const now = Date.now();
  const standings = computeStandings(state);
  const totalQuestions = state.deck.length;
  const b = state.buzzer;
  const activePrompt = BUZZER_PROMPTS[b.promptIndex];
  const promptVisible = ['open', 'locked', 'reveal'].includes(b.step);

  const onTrackCount = standings.filter((s) => !s.finished && !s.dnf).length;
  const inPitCount = state.phase === 'racing' ? standings.filter((s) => s.inPit).length : 0;
  const finishedCount = standings.filter((s) => s.finished).length;
  const heldCount = standings.filter((s) => s.held).length;

  const buzzes: BuzzerBuzzEntry[] = b.buzzes.map((entry) => {
    const p = state.players[entry.id];
    return {
      id: entry.id,
      code: p?.code || '???',
      name: p?.name || 'Unknown',
      held: Boolean(p?.held),
      timeMs: entry.timeMs
    };
  });

  const awardedPlayer = b.awarded ? state.players[b.awarded.id] : null;
  const winnerPlayer = b.winnerId ? state.players[b.winnerId] : null;

  const payload: PublicState = {
    serverTime: now,
    phase: state.phase,
    clockSeconds: Number(getClockSeconds(state).toFixed(1)),
    lightsLit: state.lightsLit,
    lightsStartedAt: state.lightsStartedAt,
    buzzerEnabled: state.buzzerEnabled,
    lapsConfig: state.lapsConfig,
    totalLaps: state.lapsConfig.length,
    totalQuestions,
    playerCount: standings.length,
    heldCount,
    onTrackCount,
    inPitCount,
    finishedCount,
    standings,
    fastestSplit: state.fastestSplit,
    fastestLap: state.fastestLap
      ? {
          playerId: state.fastestLap.playerId,
          code: state.fastestLap.code,
          name: state.fastestLap.name,
          held: state.fastestLap.held,
          ms: state.fastestLap.ms,
          lap: state.fastestLap.lap,
          lapName: state.fastestLap.lapName
        }
      : null,
    broadcastMessage: state.broadcastMessage,
    events: state.events,
    buzzer: {
      enabled: state.buzzerEnabled,
      ran: b.ran,
      step: b.step,
      stepAgeMs: Math.max(0, now - b.stepStartedAt),
      countdownRemainingMs:
        b.step === 'count' ? Math.max(0, BZ_LEAD_MS - (now - b.stepStartedAt)) : 0,
      promptIndex: b.promptIndex,
      totalPrompts: b.promptCount,
      maxPrompts: BUZZER_PROMPTS.length,
      pts: b.pts,
      wrongPenalty: b.wrongPenalty,
      prompt: role === 'host' || promptVisible ? activePrompt?.prompt || '' : null,
      hint: role === 'host' ? activePrompt?.hint || '' : undefined,
      revealedAnswer:
        role === 'host' || b.step === 'reveal' ? activePrompt?.hint || '' : null,
      open: b.open,
      sinceOpenMs: b.open && b.openedAt ? Math.max(0, now - b.openedAt) : 0,
      winnerId: b.winnerId,
      winnerCode: winnerPlayer ? winnerPlayer.code : null,
      winnerName: winnerPlayer ? winnerPlayer.name : null,
      buzzTimeMs: b.buzzTimeMs,
      buzzes,
      outIds: b.outIds.slice(),
      eligibleIds: b.eligibleIds.slice(),
      swappedIds: b.swappedIds.slice(),
      awarded:
        b.awarded && awardedPlayer
          ? {
              id: b.awarded.id,
              code: awardedPlayer.code,
              name: awardedPlayer.name,
              pts: b.awarded.pts
            }
          : null,
      pointsAwarded: b.pointsAwarded,
      log: role === 'host' ? b.log.slice() : []
    }
  };

  if (role === 'host') {
    payload.deckPreview = state.deck.map((q, idx) => ({
      index: idx + 1,
      instanceId: q.instanceId,
      lap: q.lap,
      lapName: q.lapName,
      type: q.type,
      prompt: q.prompt
    }));
    payload.availableCounts = {
      words: QUESTION_BANK.words.length,
      picture: QUESTION_BANK.picture.length,
      order: QUESTION_BANK.order.length,
      tf: QUESTION_BANK.tf.length
    };
  }

  if (playerId && state.players[playerId]) {
    const p = state.players[playerId];
    const effectiveNow = getEffectiveNow(state);
    const inPit = state.phase === 'racing' && p.pitUntil > now;
    const myStanding = standings.find((s) => s.id === p.id);
    const currentQ = p.finishRank === null && !p.dnf ? state.deck[p.currentIndex] : undefined;
    const bzSt = getPlayerBuzzerStatus(state, p.id);

    payload.me = {
      id: p.id,
      code: p.code,
      name: p.name,
      held: p.held,
      removed: p.removed,
      gridPos: p.gridPos,
      pos: myStanding ? myStanding.pos : p.gridPos,
      currentIndex: p.currentIndex,
      totalQuestions,
      inPit,
      pitRemainingMs: inPit ? Math.max(0, p.pitUntil - effectiveNow) : 0,
      pitCount: p.pitCount,
      finished: p.finishRank !== null,
      dnf: p.dnf,
      finishRank: p.finishRank,
      finishTimeMs: myStanding ? myStanding.finishTimeMs : null,
      bestSplitMs: p.bestSplitMs,
      completedLaps: p.completedLaps,
      buzzerScore: p.buzzerScore,
      eligibleForBuzzer: b.eligibleIds.includes(p.id),
      buzzerStatus: bzSt.status,
      buzzerQueuePos: bzSt.queuePos,
      question:
        includePlayerQuestion && state.phase === 'racing' && !p.removed
          ? sanitizeQuestionForPlayer(currentQ, p)
          : null
    };
  }

  return payload;
}

export function buildPlayerQuestionDeck(playerId: string): SanitizedQuestion[] {
  const { state } = getStore();
  const player = state.players[playerId];
  if (!player || player.removed) {
    throw new GameActionError(404, 'Player session not found.');
  }

  const cleanPlayer: PlayerRecord = {
    ...player,
    eliminatedOptions: [],
    lockedOrderHints: []
  };
  return state.deck.map((question) => {
    const sanitized = sanitizeQuestionForPlayer(question, cleanPlayer);
    if (!sanitized) {
      throw new GameActionError(500, 'Unable to load the race questions.');
    }
    return sanitized;
  });
}

export function buildPlayerQuestionFeedback(
  playerId: string
): PlayerQuestionFeedback | null {
  const { state } = getStore();
  const player = state.players[playerId];
  if (!player || player.removed) {
    throw new GameActionError(404, 'Player session not found.');
  }
  if (state.phase !== 'racing') return null;

  const question = sanitizeQuestionForPlayer(state.deck[player.currentIndex], player);
  if (!question) return null;
  return {
    instanceId: question.instanceId,
    eliminatedOptions: question.eliminatedOptions || [],
    lockedHints: question.lockedHints || []
  };
}

export class GameActionError extends Error {
  status: number;
  extra?: Record<string, unknown>;
  constructor(status: number, message: string, extra?: Record<string, unknown>) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

export function joinPlayer(rawInputName: string) {
  const store = getStore();
  const { state } = store;
  if (state.phase === 'ready') {
    throw new GameActionError(409, 'The grid is not open yet. Wait for the host to open it.');
  }
  if (state.phase !== 'grid_open') {
    throw new GameActionError(409, 'Race already started — joining is closed for this heat.');
  }
  const activeCount = activePlayersList(state).length;
  if (activeCount >= MAX_RACERS) {
    throw new GameActionError(409, 'The grid is full (150 racers max). Watch this race on the big screen.');
  }

  const check = validateAndFormatName(rawInputName, state.players);
  if (!check.ok) {
    throw new GameActionError(400, check.msg);
  }

  const id = crypto.randomUUID().slice(0, 12);
  const gridPos = activeCount + 1;
  const now = Date.now();

  state.players[id] = {
    id,
    name: check.name,
    code: check.code,
    held: check.held,
    removed: false,
    gridPos,
    currentIndex: 0,
    questionStartedAt: now,
    lapStartedAt: now,
    lastCorrectAt: 0,
    pitUntil: 0,
    pitCount: 0,
    eliminatedOptions: [],
    lockedOrderHints: [],
    completedLaps: [],
    bestSplitMs: null,
    finishRank: null,
    dnf: false,
    finishedAt: null,
    racePoints: 0,
    buzzerScore: 0,
    prevPos: gridPos,
    arrow: 0,
    arrowUntil: 0
  };
  state.playerOrder.push(id);
  pushEvent(
    state,
    check.held
      ? `New racer lined up on P${gridPos} (name pending host check)`
      : `${check.code} (${check.name}) lined up on P${gridPos}`,
    check.held ? 'warning' : 'info'
  );
  notifyListeners(store);

  return {
    playerId: id,
    code: check.code,
    name: check.name,
    gridPos,
    state: buildPublicState(id, 'player')
  };
}

export function submitPlayerAnswer(playerId: string, payload: { choice?: number; order?: number[] }) {
  const store = getStore();
  const { state } = store;
  const player = state.players[playerId];
  if (!player || player.removed) throw new GameActionError(404, 'Player session not found.');
  if (state.phase === 'paused') throw new GameActionError(409, 'Safety car deployed — every clock is paused.');
  if (state.phase === 'stopped') throw new GameActionError(409, 'Red flag — race is stopped.');
  if (state.phase !== 'racing') throw new GameActionError(409, 'Race is not currently active.');
  if (player.finishRank !== null || player.dnf) throw new GameActionError(409, 'You already finished the race.');

  const now = Date.now();
  if (player.pitUntil > now) {
    throw new GameActionError(429, 'Still in the pits! Wait for the 3s penalty to clear.', {
      inPit: true,
      pitRemainingMs: player.pitUntil - now
    });
  }

  const q = state.deck[player.currentIndex];
  if (!q) throw new GameActionError(400, 'No active question.');

  let isCorrect = false;
  if (q.type === 'order') {
    const itemsLen = q.items?.length || 0;
    const submittedOrder = Array.isArray(payload.order) ? payload.order.map(Number) : [];
    if (submittedOrder.length !== itemsLen) {
      throw new GameActionError(400, 'Select all steps in order before locking in.');
    }
    const canonicalSeq = submittedOrder.map((dispIdx) => q.shuffledItems?.[dispIdx]?.canonicalIndex);
    isCorrect = canonicalSeq.every((cIdx, pos) => cIdx === pos);

    if (!isCorrect) {
      const newlyLocked = new Set<number>(player.lockedOrderHints || []);
      canonicalSeq.forEach((cIdx, pos) => {
        if (cIdx === pos) newlyLocked.add(pos);
      });
      player.lockedOrderHints = Array.from(newlyLocked).sort((a, b) => a - b);
    }
  } else {
    const choice = Number(payload.choice);
    const optLen = q.options?.length || 0;
    if (!Number.isInteger(choice) || choice < 0 || choice >= optLen) {
      throw new GameActionError(400, 'Invalid option selected.');
    }
    if ((player.eliminatedOptions || []).includes(choice)) {
      throw new GameActionError(400, 'That wrong option was already removed.');
    }
    isCorrect = choice === q.answer;
    if (!isCorrect) {
      player.eliminatedOptions = [...(player.eliminatedOptions || []), choice];
    }
  }

  if (isCorrect) {
    const splitMs = Math.max(100, now - (player.questionStartedAt || state.raceStartTime || now));
    if (player.bestSplitMs === null || splitMs < player.bestSplitMs) {
      player.bestSplitMs = splitMs;
    }
    if (!state.fastestSplit || splitMs < state.fastestSplit.ms) {
      state.fastestSplit = {
        playerId: player.id,
        code: player.code,
        name: player.name,
        held: player.held,
        ms: splitMs,
        lap: q.lap
      };
      pushEvent(
        state,
        `${player.held ? '•••' : player.code} set fastest split (${(splitMs / 1000).toFixed(2)}s)`,
        'info'
      );
    }

    const prevIndex = player.currentIndex;
    player.currentIndex += 1;
    player.lastCorrectAt = now;
    player.eliminatedOptions = [];
    player.lockedOrderHints = [];
    player.questionStartedAt = now;

    // Check if this completed a lap
    const nextQ = state.deck[player.currentIndex];
    if (!nextQ || nextQ.lap !== q.lap) {
      const lapMs = Math.max(100, now - (player.lapStartedAt || state.raceStartTime || now));
      player.completedLaps.push({ lap: q.lap, lapName: q.lapName, durationMs: lapMs });
      player.lapStartedAt = now;
      const lapCount = state.lapsConfig[q.lap - 1]?.count || 1;
      const perQMs = lapMs / lapCount;
      if (!state.fastestLap || perQMs < state.fastestLap.perQMs) {
        state.fastestLap = {
          playerId: player.id,
          code: player.code,
          name: player.name,
          held: player.held,
          ms: lapMs,
          lap: q.lap,
          lapName: q.lapName,
          perQMs
        };
        pushEvent(
          state,
          `${player.held ? '•••' : player.code} set fastest Lap ${q.lap} (${(lapMs / 1000).toFixed(2)}s)`,
          'info'
        );
      }
    }

    if (prevIndex + 1 >= state.deck.length) {
      state.finishCount += 1;
      player.finishRank = state.finishCount;
      player.finishedAt = now;
      const totalSec =
        state.raceStartTime !== null
          ? Math.max(0, (now - state.raceStartTime - state.totalPausedMs) / 1000).toFixed(2)
          : '0.00';
      pushEvent(
        state,
        state.finishCount === 1
          ? `${player.held ? '•••' : player.code} takes the CHEQUERED FLAG in ${totalSec}s!`
          : `${player.held ? '•••' : player.code} finished P${state.finishCount} (${totalSec}s)`,
        'success'
      );

      // Auto-complete race when all active players have finished
      const active = activePlayersList(state);
      if (active.length > 0 && active.every((p) => p.finishRank !== null)) {
        finishRaceIntoChequered(state, now, false);
      }
    }
    notifyListeners(store);
    return {
      correct: true,
      state: buildPublicState(player.id, 'player', false),
      questionFeedback: buildPlayerQuestionFeedback(player.id)
    };
  } else {
    player.pitCount += 1;
    player.pitUntil = now + PIT_DURATION_MS;
    pushEvent(state, `${player.held ? '•••' : player.code} boxed for a 3s pit stop`, 'warning');
    notifyListeners(store);
    return {
      correct: false,
      pitUntil: player.pitUntil,
      pitRemainingMs: PIT_DURATION_MS,
      state: buildPublicState(player.id, 'player', false),
      questionFeedback: buildPlayerQuestionFeedback(player.id)
    };
  }
}

export function pressBuzzer(playerId: string) {
  const store = getStore();
  const { state } = store;
  const player = state.players[playerId];
  if (!player || player.removed) throw new GameActionError(404, 'Player not found.');
  if (state.phase !== 'buzzer') throw new GameActionError(409, 'Buzzer round is not active.');
  if (!state.buzzer.eligibleIds.includes(player.id)) {
    throw new GameActionError(403, 'Only the Top 5 finalists participate in the buzzer final.');
  }
  if (!['open', 'locked'].includes(state.buzzer.step)) {
    throw new GameActionError(409, 'Wait for the buzzers to open.');
  }
  if (state.buzzer.outIds.includes(player.id)) {
    throw new GameActionError(409, 'You are locked out for this question.');
  }
  if (state.buzzer.buzzes.some((z) => z.id === player.id)) {
    throw new GameActionError(409, 'You are already in the buzz queue.');
  }

  const timeMs = Math.max(10, Date.now() - (state.buzzer.openedAt || Date.now()));
  state.buzzer.buzzes.push({ id: player.id, timeMs });

  if (state.buzzer.step === 'open') {
    state.buzzer.winnerId = player.id;
    state.buzzer.buzzTimeMs = timeMs;
    state.buzzer.open = false;
    state.buzzer.step = 'locked';
    state.buzzer.stepStartedAt = Date.now();
    pushEvent(
      state,
      `${player.held ? '•••' : player.code} BUZZED FIRST (${(timeMs / 1000).toFixed(2)}s)`,
      'info'
    );
  } else {
    pushEvent(
      state,
      `${player.held ? '•••' : player.code} queued #${state.buzzer.buzzes.length} (+${(
        (timeMs - (state.buzzer.buzzTimeMs || 0)) /
        1000
      ).toFixed(2)}s)`,
      'neutral'
    );
  }

  notifyListeners(store);
  return { ok: true, state: buildPublicState(player.id, 'player') };
}

function transitionToLights(store: GlobalStoreContainer) {
  const { state } = store;
  clearTimers(store);
  state.phase = 'lights';
  state.lightsLit = 0;
  state.lightsStartedAt = Date.now();
  pushEvent(state, '5 red lights sequence initiated', 'warning');
  notifyListeners(store);
}

function assignRacePointsAndEligibleTop5(state: InternalGameState) {
  const standings = computeStandings(state);
  const basePoints = [100, 80, 65, 50, 40];
  standings.forEach((s, idx) => {
    if (state.players[s.id]) {
      state.players[s.id].racePoints =
        idx < basePoints.length ? basePoints[idx] : Math.max(10, 35 - idx * 5);
    }
  });
  state.buzzer.eligibleIds = standings.slice(0, 5).map((s) => s.id);
}

function finishRaceIntoChequered(state: InternalGameState, now: number, byHost: boolean) {
  state.phase = 'finished';
  state.raceEndTime = state.pausedAt || now;
  state.pausedAt = null;
  for (const p of activePlayersList(state)) {
    if (p.finishRank === null) {
      p.dnf = true;
    }
  }
  assignRacePointsAndEligibleTop5(state);
  pushEvent(
    state,
    byHost ? 'Chequered flag — Race ended by host' : 'Chequered flag — All racers finished!',
    'success'
  );
}

function startBuzzerFinal(state: InternalGameState) {
  assignRacePointsAndEligibleTop5(state);
  state.phase = 'buzzer';
  state.buzzer.ran = true;
  state.buzzer.step = 'intro';
  state.buzzer.stepStartedAt = Date.now();
  state.buzzer.promptIndex = 0;
  state.buzzer.open = false;
  state.buzzer.openedAt = null;
  state.buzzer.winnerId = null;
  state.buzzer.buzzTimeMs = null;
  state.buzzer.buzzes = [];
  state.buzzer.outIds = [];
  state.buzzer.swappedIds = [];
  state.buzzer.awarded = null;
  state.buzzer.pointsAwarded = false;
  state.buzzer.log = [];
  for (const p of activePlayersList(state)) {
    p.buzzerScore = 0;
  }
  pushEvent(state, 'Step 3: Top 5 advance to the Buzzer Final!', 'info');
}

function pauseOrStopRace(store: GlobalStoreContainer, targetPhase: 'paused' | 'stopped') {
  const { state } = store;
  if (state.phase !== 'racing' && state.phase !== 'paused') {
    throw new GameActionError(409, 'Can only pause or stop while racing.');
  }
  if (!state.pausedAt) {
    state.pausedAt = Date.now();
  }
  state.phase = targetPhase;
  pushEvent(
    state,
    targetPhase === 'paused'
      ? 'SAFETY CAR — Every clock is paused'
      : 'RED FLAG — Race stopped by host',
    'warning'
  );
  notifyListeners(store);
}

function resumeRace(store: GlobalStoreContainer) {
  const { state } = store;
  if (state.phase !== 'paused' && state.phase !== 'stopped') {
    throw new GameActionError(409, 'Race is not paused or stopped.');
  }
  const now = Date.now();
  if (state.pausedAt) {
    const delta = Math.max(0, now - state.pausedAt);
    state.totalPausedMs += delta;
    for (const p of activePlayersList(state)) {
      p.questionStartedAt += delta;
      p.lapStartedAt += delta;
      if (p.pitUntil > state.pausedAt) {
        p.pitUntil += delta;
      }
    }
    state.pausedAt = null;
  }
  state.phase = 'racing';
  pushEvent(state, 'GREEN FLAG — Race resumed', 'success');
  notifyListeners(store);
}

export function advanceHostPhase(action = 'advance'): PublicState {
  const store = getStore();
  const { state } = store;

  if (action === 'pause') {
    pauseOrStopRace(store, 'paused');
    return buildPublicState(null, 'host');
  }
  if (action === 'stop') {
    pauseOrStopRace(store, 'stopped');
    return buildPublicState(null, 'host');
  }
  if (action === 'resume' || action === 'restart_race') {
    resumeRace(store);
    return buildPublicState(null, 'host');
  }
  if (action === 'reset') {
    clearTimers(store);
    store.state = createInitialState(state.lapsConfig, state.buzzerEnabled, {
      promptCount: state.buzzer.promptCount,
      pts: state.buzzer.pts,
      wrongPenalty: state.buzzer.wrongPenalty
    });
    pushEvent(store.state, 'Track cleared — Ready for next race', 'neutral');
    notifyListeners(store);
    return buildPublicState(null, 'host');
  }

  switch (state.phase) {
    case 'ready':
      state.phase = 'grid_open';
      pushEvent(state, 'Grid is OPEN — scan QR to join', 'info');
      notifyListeners(store);
      break;
    case 'grid_open':
      transitionToLights(store);
      break;
    case 'racing':
    case 'paused':
    case 'stopped':
      clearTimers(store);
      finishRaceIntoChequered(state, Date.now(), true);
      notifyListeners(store);
      break;
    case 'finished':
      if (state.buzzerEnabled && activePlayersList(state).length > 0) {
        startBuzzerFinal(state);
      } else {
        state.phase = 'podium';
        pushEvent(state, 'Podium ceremony!', 'success');
      }
      notifyListeners(store);
      break;
    case 'buzzer':
      clearTimers(store);
      state.phase = 'podium';
      pushEvent(state, 'Buzzer final complete — Podium!', 'success');
      notifyListeners(store);
      break;
    case 'podium': {
      clearTimers(store);
      store.state = createInitialState(state.lapsConfig, state.buzzerEnabled, {
        promptCount: state.buzzer.promptCount,
        pts: state.buzzer.pts,
        wrongPenalty: state.buzzer.wrongPenalty
      });
      pushEvent(store.state, 'Track cleared — Ready for next race', 'neutral');
      notifyListeners(store);
      break;
    }
    default:
      throw new GameActionError(409, 'Wait for the 5 red lights sequence to finish.');
  }

  return buildPublicState(null, 'host');
}

export function updateHostConfig(body: {
  buzzerEnabled?: boolean;
  buzzerPromptCount?: number;
  buzzerPts?: number;
  buzzerWrongPenalty?: number;
  lapsConfig?: LapConfig[];
}): PublicState {
  const store = getStore();
  const { state } = store;

  if (typeof body.buzzerEnabled === 'boolean') {
    if (state.phase === 'buzzer' || state.phase === 'podium') {
      throw new GameActionError(409, 'Cannot toggle buzzer final once it has started.');
    }
    state.buzzerEnabled = body.buzzerEnabled;
    pushEvent(state, `Buzzer final turned ${state.buzzerEnabled ? 'ON' : 'OFF'}`, 'neutral');
  }

  if (typeof body.buzzerPromptCount === 'number') {
    const min = state.phase === 'buzzer' ? state.buzzer.promptIndex + 1 : 1;
    state.buzzer.promptCount = Math.max(min, Math.min(BUZZER_PROMPTS.length, Math.round(body.buzzerPromptCount)));
  }
  if (typeof body.buzzerPts === 'number' && [5, 10, 15, 20].includes(body.buzzerPts)) {
    state.buzzer.pts = body.buzzerPts;
  }
  if (typeof body.buzzerWrongPenalty === 'number' && [0, 5, 10].includes(body.buzzerWrongPenalty)) {
    state.buzzer.wrongPenalty = body.buzzerWrongPenalty;
  }

  if (Array.isArray(body.lapsConfig)) {
    if (state.phase !== 'ready' && state.phase !== 'grid_open') {
      throw new GameActionError(409, 'Cannot change lap questions once the race has started.');
    }
    const validKinds = new Set<LapKind>(['words', 'picture', 'order', 'tf']);
    const sanitized: Required<LapConfig>[] = body.lapsConfig.slice(0, 8).map((lap, idx) => {
      const kind = validKinds.has(lap.kind) ? lap.kind : 'words';
      const maxAvail = QUESTION_BANK[kind]?.length || 10;
      const name = String(lap.name || '').trim().slice(0, 24) || defaultLapName(kind, idx);
      return {
        name,
        kind,
        count: Math.max(1, Math.min(maxAvail, Number(lap.count) || 1))
      };
    });
    if (sanitized.length === 0) {
      throw new GameActionError(400, 'At least 1 lap is required.');
    }
    state.lapsConfig = sanitized;
    state.deck = buildRaceDeck(sanitized);
    pushEvent(
      state,
      `Updated race format: ${sanitized.length} laps, ${state.deck.length} questions`,
      'neutral'
    );
  }

  notifyListeners(store);
  return buildPublicState(null, 'host');
}

export function setBroadcastMessage(rawText: string): PublicState {
  const store = getStore();
  const { state } = store;
  const text = String(rawText || '').trim().slice(0, MAX_MESSAGE_LEN);
  state.broadcastMessage = text ? { text, sentAt: Date.now() } : null;
  if (text) {
    pushEvent(state, `Host broadcast: "${text}"`, 'info');
  }
  notifyListeners(store);
  return buildPublicState(null, 'host');
}

export function moderatePlayer(
  playerId: string,
  action: 'approve' | 'rename' | 'remove',
  newName?: string
): PublicState {
  const store = getStore();
  const { state } = store;
  const p = state.players[playerId];
  if (!p || p.removed) return buildPublicState(null, 'host');

  if (action === 'approve') {
    p.held = false;
    pushEvent(state, `Approved ${p.code} (${p.name})`, 'info');
  } else if (action === 'rename') {
    const check = validateAndFormatName(newName || '', state.players, playerId);
    if (!check.ok) {
      throw new GameActionError(400, check.msg);
    }
    const oldCode = p.code;
    p.name = check.name;
    p.code = check.code;
    p.held = check.held;
    pushEvent(state, `Renamed ${oldCode} -> ${p.code} (${p.name})`, 'info');
  } else if (action === 'remove') {
    p.removed = true;
    state.playerOrder = state.playerOrder.filter((id) => id !== playerId);
    state.buzzer.eligibleIds = state.buzzer.eligibleIds.filter((id) => id !== playerId);
    if (state.buzzer.winnerId === playerId) {
      state.buzzer.winnerId = null;
    }
    pushEvent(state, `Removed ${p.code} (${p.name}) from grid`, 'neutral');
  }

  notifyListeners(store);
  return buildPublicState(null, 'host');
}

export function removePlayer(playerId: string): PublicState {
  return moderatePlayer(playerId, 'remove');
}

function clearBuzzerQuestionState(state: InternalGameState) {
  state.buzzer.open = false;
  state.buzzer.openedAt = null;
  state.buzzer.winnerId = null;
  state.buzzer.buzzTimeMs = null;
  state.buzzer.buzzes = [];
  state.buzzer.outIds = [];
  state.buzzer.awarded = null;
  state.buzzer.pointsAwarded = false;
}

function awardBuzzerPoints(state: InternalGameState, playerId: string, pts: number, why: string) {
  const p = state.players[playerId];
  if (!p) return;
  p.buzzerScore += pts;
  state.buzzer.log.unshift({ id: p.id, code: p.code, pts, why });
  if (state.buzzer.log.length > 30) state.buzzer.log.length = 30;
}

export function judgeBuzzer(
  action: string,
  options?: { points?: number; playerId?: string; delta?: number; ok?: boolean }
): PublicState {
  const store = getStore();
  const { state } = store;
  const b = state.buzzer;
  if (state.phase !== 'buzzer') {
    throw new GameActionError(409, 'Not in buzzer phase.');
  }

  if (action === 'swap' && options?.playerId && b.step === 'intro') {
    const idx = b.eligibleIds.indexOf(options.playerId);
    const standings = computeStandings(state);
    const nextCandidate = standings.find(
      (s) => !b.eligibleIds.includes(s.id) && !b.swappedIds.includes(s.id)
    );
    if (idx >= 0 && nextCandidate) {
      b.swappedIds.push(options.playerId);
      if (state.players[options.playerId]) state.players[options.playerId].buzzerScore = 0;
      b.eligibleIds.splice(idx, 1, nextCandidate.id);
      if (state.players[nextCandidate.id]) state.players[nextCandidate.id].buzzerScore = 0;
      const orderMap = new Map(standings.map((s, i) => [s.id, i]));
      b.eligibleIds.sort((x, y) => (orderMap.get(x) ?? 999) - (orderMap.get(y) ?? 999));
      pushEvent(state, `Swapped finalist -> ${nextCandidate.code} enters Top 5`, 'info');
    }
  } else if (action === 'next') {
    if (b.step === 'intro') {
      b.promptIndex = 0;
      clearBuzzerQuestionState(state);
      b.step = 'ready';
      b.stepStartedAt = Date.now();
    } else if (b.step === 'reveal' && b.promptIndex + 1 < b.promptCount) {
      b.promptIndex += 1;
      clearBuzzerQuestionState(state);
      b.step = 'ready';
      b.stepStartedAt = Date.now();
    } else if (b.step !== 'ready' && b.step !== 'count') {
      b.promptIndex = (b.promptIndex + 1) % b.promptCount;
      clearBuzzerQuestionState(state);
      b.step = 'ready';
      b.stepStartedAt = Date.now();
    }
    pushEvent(state, `Buzzer question ${b.promptIndex + 1} queued`, 'info');
  } else if (action === 'show' && b.step === 'ready') {
    clearTimers(store);
    b.step = 'count';
    b.stepStartedAt = Date.now();
    pushEvent(state, `Buzzer question ${b.promptIndex + 1}: 3, 2, 1...`, 'warning');
  } else if ((action === 'judge' || action === 'award' || action === 'reopen') && b.step === 'locked') {
    const isCorrect =
      action === 'award' ? true : action === 'reopen' ? false : Boolean(options?.ok);
    const ansId = b.winnerId;
    if (ansId && state.players[ansId]) {
      if (isCorrect) {
        const pts = options?.points ?? b.pts;
        awardBuzzerPoints(state, ansId, pts, `Correct · Q${b.promptIndex + 1}`);
        b.awarded = { id: ansId, pts };
        b.pointsAwarded = true;
        b.open = false;
        b.step = 'reveal';
        b.stepStartedAt = Date.now();
        pushEvent(
          state,
          `+${pts} pts to ${state.players[ansId].held ? '•••' : state.players[ansId].code}!`,
          'success'
        );
      } else {
        if (b.wrongPenalty > 0) {
          awardBuzzerPoints(state, ansId, -b.wrongPenalty, `Wrong · Q${b.promptIndex + 1}`);
        }
        b.outIds.push(ansId);
        const nextInLine = b.buzzes.find((z) => !b.outIds.includes(z.id));
        if (nextInLine && state.players[nextInLine.id]) {
          b.winnerId = nextInLine.id;
          b.buzzTimeMs = nextInLine.timeMs;
          b.step = 'locked';
          b.stepStartedAt = Date.now();
          pushEvent(
            state,
            `${state.players[ansId].code} wrong — turn passes to ${state.players[nextInLine.id].code}`,
            'warning'
          );
        } else if (b.outIds.length >= b.eligibleIds.length) {
          b.winnerId = null;
          b.open = false;
          b.step = 'reveal';
          b.stepStartedAt = Date.now();
          pushEvent(state, 'All finalists out — answer revealed', 'neutral');
        } else {
          b.winnerId = null;
          b.buzzTimeMs = null;
          b.open = true;
          b.openedAt = Date.now();
          b.step = 'open';
          b.stepStartedAt = Date.now();
          pushEvent(state, 'Wrong answer — buzzers re-opened!', 'warning');
        }
      }
    }
  } else if (action === 'reveal' && ['open', 'locked'].includes(b.step)) {
    b.winnerId = null;
    b.open = false;
    b.awarded = null;
    b.step = 'reveal';
    b.stepStartedAt = Date.now();
    pushEvent(state, 'Host revealed the answer', 'neutral');
  } else if (action === 'finish' && b.step === 'reveal') {
    b.step = 'done';
    b.stepStartedAt = Date.now();
    pushEvent(state, 'Buzzer final scores locked!', 'success');
  } else if (action === 'extra' && b.step === 'done' && b.promptCount < BUZZER_PROMPTS.length) {
    b.promptCount += 1;
    b.promptIndex = b.promptCount - 1;
    clearBuzzerQuestionState(state);
    b.step = 'ready';
    b.stepStartedAt = Date.now();
    pushEvent(state, 'Tie-break question added!', 'warning');
  } else if (action === 'points' && options?.playerId && b.eligibleIds.includes(options.playerId)) {
    const delta = Number(options.delta) || 0;
    if (delta !== 0) {
      awardBuzzerPoints(state, options.playerId, delta, 'Manual');
    }
  } else if (action === 'undo') {
    const last = b.log.shift();
    if (last && state.players[last.id]) {
      state.players[last.id].buzzerScore -= last.pts;
      pushEvent(state, `Undid ${last.pts > 0 ? '+' : ''}${last.pts} for ${last.code}`, 'neutral');
    }
  }

  notifyListeners(store);
  return buildPublicState(null, 'host');
}

export function resetStoreForTest() {
  const store = getStore();
  clearTimers(store);
  store.state = createInitialState();
}
