export type RacePhase =
  | 'ready'
  | 'grid_open'
  | 'lights'
  | 'racing'
  | 'paused'
  | 'stopped'
  | 'finished'
  | 'buzzer'
  | 'podium';

export type LapKind = 'words' | 'picture' | 'order' | 'tf';

export type BuzzerStep = 'intro' | 'ready' | 'count' | 'open' | 'locked' | 'reveal' | 'done';

export interface LapConfig {
  name?: string;
  kind: LapKind;
  count: number;
}

export interface StandingRow {
  pos: number;
  id: string;
  code: string;
  name: string;
  held: boolean;
  gridPos: number;
  currentIndex: number;
  totalQuestions: number;
  lap: number;
  inPit: boolean;
  pitRemainingMs: number;
  pitCount: number;
  finished: boolean;
  dnf: boolean;
  finishRank: number | null;
  finishTimeMs: number | null;
  lastCorrectAtMs: number;
  bestSplitMs: number | null;
  buzzerScore: number;
  racePoints: number;
  totalScore: number;
  eligibleForBuzzer: boolean;
  arrow: number;
}

export interface LockedOrderHint {
  slotIndex: number;
  displayIndex: number;
  label: string;
}

export interface ShuffledOrderItem {
  displayIndex: number;
  label: string;
}

export interface SanitizedQuestion {
  instanceId: string;
  lap: number;
  lapName: string;
  lapKind: LapKind;
  type: LapKind;
  prompt: string;
  svg?: string;
  image?: string;
  imageAlt?: string;
  options?: string[];
  eliminatedOptions?: number[];
  shuffledItems?: ShuffledOrderItem[];
  lockedHints?: LockedOrderHint[];
}

export interface PlayerQuestionFeedback {
  instanceId: string;
  eliminatedOptions: number[];
  lockedHints: LockedOrderHint[];
}

export interface LapCompletion {
  lap: number;
  lapName: string;
  durationMs: number;
}

export interface PlayerMeState {
  id: string;
  code: string;
  name: string;
  held: boolean;
  removed: boolean;
  gridPos: number;
  pos: number;
  currentIndex: number;
  totalQuestions: number;
  inPit: boolean;
  pitRemainingMs: number;
  pitCount: number;
  finished: boolean;
  dnf: boolean;
  finishRank: number | null;
  finishTimeMs: number | null;
  bestSplitMs: number | null;
  completedLaps: LapCompletion[];
  buzzerScore: number;
  eligibleForBuzzer: boolean;
  buzzerStatus: 'idle' | 'answer' | 'queue' | 'out';
  buzzerQueuePos: number | null;
  question: SanitizedQuestion | null;
}

export interface RaceEvent {
  id: string;
  timeOffsetSec: string;
  text: string;
  tone: 'neutral' | 'info' | 'warning' | 'success';
}

export interface FastestSplit {
  playerId: string;
  code: string;
  name: string;
  held: boolean;
  ms: number;
  lap: number;
}

export interface FastestLap {
  playerId: string;
  code: string;
  name: string;
  held: boolean;
  ms: number;
  lap: number;
  lapName: string;
}

export interface BuzzerBuzzEntry {
  id: string;
  code: string;
  name: string;
  held: boolean;
  timeMs: number;
}

export interface BuzzerLogEntry {
  id: string;
  code: string;
  pts: number;
  why: string;
}

export interface BuzzerPublicState {
  enabled: boolean;
  ran: boolean;
  step: BuzzerStep;
  stepAgeMs: number;
  countdownRemainingMs: number;
  promptIndex: number;
  totalPrompts: number;
  maxPrompts: number;
  pts: number;
  wrongPenalty: number;
  prompt: string | null;
  hint?: string;
  revealedAnswer: string | null;
  open: boolean;
  sinceOpenMs: number;
  winnerId: string | null;
  winnerCode: string | null;
  winnerName: string | null;
  buzzTimeMs: number | null;
  buzzes: BuzzerBuzzEntry[];
  outIds: string[];
  eligibleIds: string[];
  swappedIds: string[];
  awarded: { id: string; code: string; name: string; pts: number } | null;
  pointsAwarded: boolean;
  log: BuzzerLogEntry[];
}

export interface DeckPreviewItem {
  index: number;
  instanceId: string;
  lap: number;
  lapName: string;
  type: LapKind;
  prompt: string;
}

export interface PublicState {
  serverTime: number;
  phase: RacePhase;
  clockSeconds: number;
  lightsLit: number;
  lightsStartedAt: number | null;
  buzzerEnabled: boolean;
  lapsConfig: Required<LapConfig>[];
  totalLaps: number;
  totalQuestions: number;
  playerCount: number;
  heldCount: number;
  onTrackCount: number;
  inPitCount: number;
  finishedCount: number;
  standings: StandingRow[];
  fastestSplit: FastestSplit | null;
  fastestLap: FastestLap | null;
  broadcastMessage: { text: string; sentAt: number } | null;
  events: RaceEvent[];
  buzzer: BuzzerPublicState;
  deckPreview?: DeckPreviewItem[];
  availableCounts?: Record<LapKind, number>;
  me?: PlayerMeState;
}
