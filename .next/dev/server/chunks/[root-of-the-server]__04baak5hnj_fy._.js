module.exports=[(()=>{"use strict";return["[project]/src/app/api/qr/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/qrcode/lib/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gameStore$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/gameStore.ts [app-route] (ecmascript)");
;
;
const dynamic = 'force-dynamic';
async function GET(req) {
    const port = req.nextUrl.port || '3000';
    const target = req.nextUrl.searchParams.get('url') || `http://${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gameStore$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLanIPv4"])()}:${port}/play`;
    const svg = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].toString(target, {
        type: 'svg',
        margin: 1,
        errorCorrectionLevel: 'M',
        color: {
            dark: '#07080A',
            light: '#FFFFFF'
        }
    });
    return new Response(svg, {
        headers: {
            'Content-Type': 'image/svg+xml; charset=utf-8',
            'Cache-Control': 'no-store'
        }
    });
}
}),"[project]/src/lib/gameStore.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GameActionError",
    ()=>GameActionError,
    "advanceHostPhase",
    ()=>advanceHostPhase,
    "advanceTimedTransitions",
    ()=>advanceTimedTransitions,
    "buildPlayerQuestionDeck",
    ()=>buildPlayerQuestionDeck,
    "buildPlayerQuestionFeedback",
    ()=>buildPlayerQuestionFeedback,
    "buildPublicState",
    ()=>buildPublicState,
    "createInitialGameState",
    ()=>createInitialGameState,
    "getGameStateSnapshot",
    ()=>getGameStateSnapshot,
    "getLanIPv4",
    ()=>getLanIPv4,
    "joinPlayer",
    ()=>joinPlayer,
    "judgeBuzzer",
    ()=>judgeBuzzer,
    "moderatePlayer",
    ()=>moderatePlayer,
    "pressBuzzer",
    ()=>pressBuzzer,
    "removePlayer",
    ()=>removePlayer,
    "resetStoreForTest",
    ()=>resetStoreForTest,
    "setBroadcastMessage",
    ()=>setBroadcastMessage,
    "setGameStateSnapshot",
    ()=>setGameStateSnapshot,
    "submitPlayerAnswer",
    ()=>submitPlayerAnswer,
    "subscribeEvents",
    ()=>subscribeEvents,
    "updateHostConfig",
    ()=>updateHostConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$os__$5b$external$5d$__$28$os$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/os [external] (os, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/questions.ts [app-route] (ecmascript)");
;
;
;
const PIT_DURATION_MS = 3000;
const LIGHT_STEP_MS = 850;
const BZ_LEAD_MS = 3000;
const MAX_RACERS = 150;
const MAX_MESSAGE_LEN = 72;
/* ---------- Name cleaning, 3-letter code generation, and moderation ---------- */ const BAD_WORDS = [
    'idiot',
    'stupid',
    'damn',
    'crap',
    'dumb',
    'loser',
    'suck',
    'shit',
    'fuck',
    'bitch',
    'bastard',
    'slut',
    'whore',
    'dick',
    'cunt',
    'porn',
    'nazi',
    'retard',
    'chutiya',
    'bhosd',
    'madarch',
    'behench',
    'bhench',
    'gandu',
    'randi',
    'harami',
    'kamina',
    'lund'
];
const BAD_CODES = new Set([
    'ASS',
    'FUK',
    'FUC',
    'FCK',
    'SEX',
    'KKK',
    'CUM',
    'TIT',
    'DIK',
    'DIC',
    'WTF',
    'FAP',
    'PIS',
    'NIG',
    'NAZ',
    'POO',
    'PEE',
    'BUM',
    'HOE',
    'SUX',
    'XXX',
    'GAN',
    'LUN',
    'BSD',
    'MCB',
    'BKL',
    'CHU'
]);
const RESERVED_NAMES = new Set([
    'admin',
    'administrator',
    'host',
    'moderator',
    'mod',
    'gdg',
    'gdgnoida',
    'racecontrol',
    'racedirector',
    'official',
    'organiser',
    'organizer',
    'system',
    'fcube',
    'f3',
    'null',
    'undefined',
    'anonymous',
    'everyone',
    'nobody'
]);
const LEET = {
    '0': 'o',
    '1': 'i',
    '3': 'e',
    '4': 'a',
    '5': 's',
    '7': 't',
    '8': 'b',
    '@': 'a',
    '$': 's',
    '!': 'i',
    '|': 'l'
};
const fold = (s)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[æÆ]/g, 'ae').replace(/[øØ]/g, 'o').replace(/[łŁ]/g, 'l').replace(/[đĐ]/g, 'd');
function cleanName(raw) {
    const s = String(raw || '').normalize('NFC').replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/g, '').replace(/[\u0000-\u001F\u007F]/g, '').replace(/\p{Extended_Pictographic}|\uFE0F|\u20E3/gu, '').replace(/[<>{}\[\]\\\/`"^~|*=+#%&;:]/g, '').replace(/\s+/g, ' ').trim().replace(/^[^\p{L}\p{N}]+/u, '').replace(/[^\p{L}\p{N}.]+$/u, '');
    return Array.from(s).slice(0, 18).join('').trim();
}
const latinOf = (s)=>fold(s).toUpperCase().replace(/[^A-Z]/g, '');
const nameKey = (s)=>fold(cleanName(s)).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function isBadName(n) {
    const s = fold(n).replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[0134578@$!|]/g, (c)=>LEET[c] || c);
    const toks = s.split(/[^a-z]+/).filter(Boolean);
    const cand = [
        ...toks
    ];
    let run = '';
    toks.forEach((t)=>{
        if (t.length === 1) run += t;
        else {
            if (run.length > 2) cand.push(run);
            run = '';
        }
    });
    if (run.length > 2) cand.push(run);
    if (toks.length > 1) cand.push(toks.join(''));
    const END = /^(s|es|y|ty|ie|er|ers|ed|ing|head|face|hole|bag|ass|lord|bot|boy|girl|king|queen)$/;
    return cand.some((t)=>BAD_WORDS.some((w)=>t === w || t.startsWith(w) && (w.length >= 6 || END.test(t.slice(w.length)))));
}
function tidyCase(s) {
    if (s.length > 3 && (s === s.toLowerCase() || s === s.toUpperCase())) {
        return s.toLowerCase().replace(/(^|[\s\-'’])(\p{L})/gu, (_, a, c)=>a + c.toUpperCase());
    }
    return s;
}
function generateDriverCode(rawName, used) {
    const L = latinOf(rawName);
    const base = (L + 'XXX').slice(0, 3);
    const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const ok = (c)=>!used.has(c) && !BAD_CODES.has(c);
    if (ok(base)) return base;
    for (const c of new Set((L.slice(3) + alpha).split(''))){
        const k = base.slice(0, 2) + c;
        if (ok(k)) return k;
    }
    for (const m of alpha){
        for (const c of alpha){
            const k = base[0] + m + c;
            if (ok(k)) return k;
        }
    }
    return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(2).toString('hex').toUpperCase().slice(0, 3);
}
function validateAndFormatName(raw, players, exceptId) {
    const name = tidyCase(cleanName(raw));
    if (!name) {
        return {
            ok: false,
            msg: String(raw || '').trim() ? 'Use letters, not just emoji or symbols.' : 'Enter your name to join the grid.'
        };
    }
    const L = latinOf(name);
    if (!L.length) {
        return {
            ok: false,
            msg: 'Add your name in English letters too so we can create your 3-letter code.'
        };
    }
    if (L.length < 2) {
        return {
            ok: false,
            msg: 'At least 2 letters, please.'
        };
    }
    const key = nameKey(name);
    if (RESERVED_NAMES.has(key)) {
        return {
            ok: false,
            msg: 'That name is reserved. Pick another.'
        };
    }
    const activePlayers = Object.values(players).filter((p)=>!p.removed && p.id !== exceptId);
    if (activePlayers.some((p)=>nameKey(p.name) === key)) {
        return {
            ok: false,
            msg: `${name} is already on the grid.`
        };
    }
    const usedCodes = new Set(activePlayers.map((p)=>p.code));
    return {
        ok: true,
        name,
        code: generateDriverCode(name, usedCodes),
        held: isBadName(name)
    };
}
const globalForF3 = globalThis;
function defaultLapsConfig() {
    return [
        {
            name: 'The Straights',
            kind: 'words',
            count: 10
        },
        {
            name: 'The Sectors',
            kind: 'picture',
            count: 10
        },
        {
            name: 'Twisty Turns',
            kind: 'order',
            count: 5
        }
    ];
}
function createInitialState(lapsConfig = defaultLapsConfig(), buzzerEnabled = false, buzzerSettings) {
    const promptCount = Math.max(1, Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BUZZER_PROMPTS"].length, buzzerSettings?.promptCount ?? 4));
    const pts = buzzerSettings?.pts ?? 10;
    const wrongPenalty = buzzerSettings?.wrongPenalty ?? 0;
    return {
        phase: 'ready',
        lapsConfig,
        deck: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildRaceDeck"])(lapsConfig),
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
function getStore() {
    if (!globalForF3.__f3Store) {
        globalForF3.__f3Store = {
            state: createInitialState(),
            timers: [],
            listeners: new Set()
        };
    }
    return globalForF3.__f3Store;
}
function clearTimers(store) {
    for (const t of store.timers)clearTimeout(t);
    store.timers = [];
}
function getGameStateSnapshot() {
    return getStore().state;
}
function setGameStateSnapshot(state) {
    const store = getStore();
    clearTimers(store);
    store.state = state;
}
function createInitialGameState() {
    return createInitialState();
}
function advanceTimedTransitions() {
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
            for (const player of activePlayersList(state)){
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
    if (state.phase === 'buzzer' && state.buzzer.step === 'count' && now - state.buzzer.stepStartedAt >= BZ_LEAD_MS) {
        const openedAt = state.buzzer.stepStartedAt + BZ_LEAD_MS;
        state.buzzer.step = 'open';
        state.buzzer.stepStartedAt = openedAt;
        state.buzzer.open = true;
        state.buzzer.openedAt = openedAt;
        pushEvent(state, 'BUZZERS OPEN!', 'success');
        notifyListeners(store);
    }
}
function notifyListeners(store) {
    if (store.listeners.size === 0) return;
    const payload = `event: tick\ndata: ${JSON.stringify({
        serverTime: Date.now(),
        phase: store.state.phase
    })}\n\n`;
    for (const send of store.listeners){
        try {
            send(payload);
        } catch  {
            store.listeners.delete(send);
        }
    }
}
function subscribeEvents(listener) {
    const store = getStore();
    store.listeners.add(listener);
    return ()=>{
        store.listeners.delete(listener);
    };
}
function getLanIPv4() {
    const nets = __TURBOPACK__imported__module__$5b$externals$5d2f$os__$5b$external$5d$__$28$os$2c$__cjs$29$__["default"].networkInterfaces();
    for (const name of Object.keys(nets)){
        const entries = nets[name] || [];
        for (const net of entries){
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return '127.0.0.1';
}
function pushEvent(state, text, tone = 'neutral') {
    const sec = getClockSeconds(state).toFixed(1);
    state.events.unshift({
        id: __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomUUID().slice(0, 8),
        timeOffsetSec: sec,
        text,
        tone
    });
    if (state.events.length > 14) {
        state.events.length = 14;
    }
}
function activePlayersList(state) {
    return Object.values(state.players).filter((p)=>!p.removed);
}
function getEffectiveNow(state) {
    return state.pausedAt || state.raceEndTime || Date.now();
}
function getClockSeconds(state) {
    if (state.phase === 'ready' || state.phase === 'grid_open' || state.phase === 'lights') {
        return 0;
    }
    if (state.raceStartTime === null) return 0;
    const end = getEffectiveNow(state);
    return Math.max(0, (end - state.raceStartTime - state.totalPausedMs) / 1000);
}
function compareRaceOrder(a, b) {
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
function computeStandings(state) {
    const list = activePlayersList(state);
    const now = Date.now();
    const effectiveNow = getEffectiveNow(state);
    const preRace = state.phase === 'ready' || state.phase === 'grid_open' || state.phase === 'lights';
    const useBuzzerRank = state.buzzer.ran && (state.phase === 'podium' || state.phase === 'buzzer' && state.buzzer.step === 'done');
    const sorted = [
        ...list
    ].sort((a, b)=>{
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
    return sorted.map((p, idx)=>{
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
        const lap = p.finishRank !== null ? state.lapsConfig.length : currentQ ? currentQ.lap : state.lapsConfig.length;
        const finishTimeMs = p.finishedAt && state.raceStartTime !== null ? Math.max(0, p.finishedAt - state.raceStartTime - state.totalPausedMs) : null;
        const lastCorrectAtMs = p.lastCorrectAt && state.raceStartTime !== null ? Math.max(0, p.lastCorrectAt - state.raceStartTime) : 0;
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
function sanitizeQuestionForPlayer(q, player) {
    if (!q) return null;
    const base = {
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
    if (q.type === 'order' && q.shuffledItems && q.items) {
        base.shuffledItems = q.shuffledItems.map((entry, idx)=>({
                displayIndex: idx,
                label: entry.label
            }));
        base.lockedHints = (player.lockedOrderHints || []).map((slotIdx)=>{
            const displayIdx = q.shuffledItems.findIndex((e)=>e.canonicalIndex === slotIdx);
            return {
                slotIndex: slotIdx,
                displayIndex: displayIdx,
                label: q.items[slotIdx]
            };
        });
    } else {
        base.options = q.options;
        base.eliminatedOptions = player.eliminatedOptions || [];
    }
    return base;
}
function getPlayerBuzzerStatus(state, playerId) {
    const b = state.buzzer;
    if (b.outIds.includes(playerId)) return {
        status: 'out',
        queuePos: null
    };
    if (b.winnerId === playerId) return {
        status: 'answer',
        queuePos: null
    };
    const activeQueue = b.buzzes.filter((z)=>!b.outIds.includes(z.id));
    const qIdx = activeQueue.findIndex((z)=>z.id === playerId);
    if (qIdx >= 0) return {
        status: 'queue',
        queuePos: qIdx + 1
    };
    return {
        status: 'idle',
        queuePos: null
    };
}
function buildPublicState(playerId = null, role = 'public', includePlayerQuestion = true) {
    advanceTimedTransitions();
    const { state } = getStore();
    const now = Date.now();
    const standings = computeStandings(state);
    const totalQuestions = state.deck.length;
    const b = state.buzzer;
    const activePrompt = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BUZZER_PROMPTS"][b.promptIndex];
    const promptVisible = [
        'open',
        'locked',
        'reveal'
    ].includes(b.step);
    const onTrackCount = standings.filter((s)=>!s.finished && !s.dnf).length;
    const inPitCount = state.phase === 'racing' ? standings.filter((s)=>s.inPit).length : 0;
    const finishedCount = standings.filter((s)=>s.finished).length;
    const heldCount = standings.filter((s)=>s.held).length;
    const buzzes = b.buzzes.map((entry)=>{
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
    const payload = {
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
        fastestLap: state.fastestLap ? {
            playerId: state.fastestLap.playerId,
            code: state.fastestLap.code,
            name: state.fastestLap.name,
            held: state.fastestLap.held,
            ms: state.fastestLap.ms,
            lap: state.fastestLap.lap,
            lapName: state.fastestLap.lapName
        } : null,
        broadcastMessage: state.broadcastMessage,
        events: state.events,
        buzzer: {
            enabled: state.buzzerEnabled,
            ran: b.ran,
            step: b.step,
            stepAgeMs: Math.max(0, now - b.stepStartedAt),
            countdownRemainingMs: b.step === 'count' ? Math.max(0, BZ_LEAD_MS - (now - b.stepStartedAt)) : 0,
            promptIndex: b.promptIndex,
            totalPrompts: b.promptCount,
            maxPrompts: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BUZZER_PROMPTS"].length,
            pts: b.pts,
            wrongPenalty: b.wrongPenalty,
            prompt: role === 'host' || promptVisible ? activePrompt?.prompt || '' : null,
            hint: role === 'host' ? activePrompt?.hint || '' : undefined,
            revealedAnswer: role === 'host' || b.step === 'reveal' ? activePrompt?.hint || '' : null,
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
            awarded: b.awarded && awardedPlayer ? {
                id: b.awarded.id,
                code: awardedPlayer.code,
                name: awardedPlayer.name,
                pts: b.awarded.pts
            } : null,
            pointsAwarded: b.pointsAwarded,
            log: role === 'host' ? b.log.slice() : []
        }
    };
    if (role === 'host') {
        payload.deckPreview = state.deck.map((q, idx)=>({
                index: idx + 1,
                instanceId: q.instanceId,
                lap: q.lap,
                lapName: q.lapName,
                type: q.type,
                prompt: q.prompt
            }));
        payload.availableCounts = {
            words: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["QUESTION_BANK"].words.length,
            picture: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["QUESTION_BANK"].picture.length,
            order: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["QUESTION_BANK"].order.length,
            tf: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["QUESTION_BANK"].tf.length
        };
    }
    if (playerId && state.players[playerId]) {
        const p = state.players[playerId];
        const effectiveNow = getEffectiveNow(state);
        const inPit = state.phase === 'racing' && p.pitUntil > now;
        const myStanding = standings.find((s)=>s.id === p.id);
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
            question: includePlayerQuestion && state.phase === 'racing' && !p.removed ? sanitizeQuestionForPlayer(currentQ, p) : null
        };
    }
    return payload;
}
function buildPlayerQuestionDeck(playerId) {
    const { state } = getStore();
    const player = state.players[playerId];
    if (!player || player.removed) {
        throw new GameActionError(404, 'Player session not found.');
    }
    const cleanPlayer = {
        ...player,
        eliminatedOptions: [],
        lockedOrderHints: []
    };
    return state.deck.map((question)=>{
        const sanitized = sanitizeQuestionForPlayer(question, cleanPlayer);
        if (!sanitized) {
            throw new GameActionError(500, 'Unable to load the race questions.');
        }
        return sanitized;
    });
}
function buildPlayerQuestionFeedback(playerId) {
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
class GameActionError extends Error {
    status;
    extra;
    constructor(status, message, extra){
        super(message);
        this.status = status;
        this.extra = extra;
    }
}
function joinPlayer(rawInputName) {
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
    const id = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomUUID().slice(0, 12);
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
    pushEvent(state, check.held ? `New racer lined up on P${gridPos} (name pending host check)` : `${check.code} (${check.name}) lined up on P${gridPos}`, check.held ? 'warning' : 'info');
    notifyListeners(store);
    return {
        playerId: id,
        code: check.code,
        name: check.name,
        gridPos,
        state: buildPublicState(id, 'player')
    };
}
function submitPlayerAnswer(playerId, payload) {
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
        const canonicalSeq = submittedOrder.map((dispIdx)=>q.shuffledItems?.[dispIdx]?.canonicalIndex);
        isCorrect = canonicalSeq.every((cIdx, pos)=>cIdx === pos);
        if (!isCorrect) {
            const newlyLocked = new Set(player.lockedOrderHints || []);
            canonicalSeq.forEach((cIdx, pos)=>{
                if (cIdx === pos) newlyLocked.add(pos);
            });
            player.lockedOrderHints = Array.from(newlyLocked).sort((a, b)=>a - b);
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
            player.eliminatedOptions = [
                ...player.eliminatedOptions || [],
                choice
            ];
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
            pushEvent(state, `${player.held ? '•••' : player.code} set fastest split (${(splitMs / 1000).toFixed(2)}s)`, 'info');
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
            player.completedLaps.push({
                lap: q.lap,
                lapName: q.lapName,
                durationMs: lapMs
            });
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
                pushEvent(state, `${player.held ? '•••' : player.code} set fastest Lap ${q.lap} (${(lapMs / 1000).toFixed(2)}s)`, 'info');
            }
        }
        if (prevIndex + 1 >= state.deck.length) {
            state.finishCount += 1;
            player.finishRank = state.finishCount;
            player.finishedAt = now;
            const totalSec = state.raceStartTime !== null ? Math.max(0, (now - state.raceStartTime - state.totalPausedMs) / 1000).toFixed(2) : '0.00';
            pushEvent(state, state.finishCount === 1 ? `${player.held ? '•••' : player.code} takes the CHEQUERED FLAG in ${totalSec}s!` : `${player.held ? '•••' : player.code} finished P${state.finishCount} (${totalSec}s)`, 'success');
            // Auto-complete race when all active players have finished
            const active = activePlayersList(state);
            if (active.length > 0 && active.every((p)=>p.finishRank !== null)) {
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
function pressBuzzer(playerId) {
    const store = getStore();
    const { state } = store;
    const player = state.players[playerId];
    if (!player || player.removed) throw new GameActionError(404, 'Player not found.');
    if (state.phase !== 'buzzer') throw new GameActionError(409, 'Buzzer round is not active.');
    if (!state.buzzer.eligibleIds.includes(player.id)) {
        throw new GameActionError(403, 'Only the Top 5 finalists participate in the buzzer final.');
    }
    if (![
        'open',
        'locked'
    ].includes(state.buzzer.step)) {
        throw new GameActionError(409, 'Wait for the buzzers to open.');
    }
    if (state.buzzer.outIds.includes(player.id)) {
        throw new GameActionError(409, 'You are locked out for this question.');
    }
    if (state.buzzer.buzzes.some((z)=>z.id === player.id)) {
        throw new GameActionError(409, 'You are already in the buzz queue.');
    }
    const timeMs = Math.max(10, Date.now() - (state.buzzer.openedAt || Date.now()));
    state.buzzer.buzzes.push({
        id: player.id,
        timeMs
    });
    if (state.buzzer.step === 'open') {
        state.buzzer.winnerId = player.id;
        state.buzzer.buzzTimeMs = timeMs;
        state.buzzer.open = false;
        state.buzzer.step = 'locked';
        state.buzzer.stepStartedAt = Date.now();
        pushEvent(state, `${player.held ? '•••' : player.code} BUZZED FIRST (${(timeMs / 1000).toFixed(2)}s)`, 'info');
    } else {
        pushEvent(state, `${player.held ? '•••' : player.code} queued #${state.buzzer.buzzes.length} (+${((timeMs - (state.buzzer.buzzTimeMs || 0)) / 1000).toFixed(2)}s)`, 'neutral');
    }
    notifyListeners(store);
    return {
        ok: true,
        state: buildPublicState(player.id, 'player')
    };
}
function transitionToLights(store) {
    const { state } = store;
    clearTimers(store);
    state.phase = 'lights';
    state.lightsLit = 0;
    state.lightsStartedAt = Date.now();
    pushEvent(state, '5 red lights sequence initiated', 'warning');
    notifyListeners(store);
}
function assignRacePointsAndEligibleTop5(state) {
    const standings = computeStandings(state);
    const basePoints = [
        100,
        80,
        65,
        50,
        40
    ];
    standings.forEach((s, idx)=>{
        if (state.players[s.id]) {
            state.players[s.id].racePoints = idx < basePoints.length ? basePoints[idx] : Math.max(10, 35 - idx * 5);
        }
    });
    state.buzzer.eligibleIds = standings.slice(0, 5).map((s)=>s.id);
}
function finishRaceIntoChequered(state, now, byHost) {
    state.phase = 'finished';
    state.raceEndTime = state.pausedAt || now;
    state.pausedAt = null;
    for (const p of activePlayersList(state)){
        if (p.finishRank === null) {
            p.dnf = true;
        }
    }
    assignRacePointsAndEligibleTop5(state);
    pushEvent(state, byHost ? 'Chequered flag — Race ended by host' : 'Chequered flag — All racers finished!', 'success');
}
function startBuzzerFinal(state) {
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
    for (const p of activePlayersList(state)){
        p.buzzerScore = 0;
    }
    pushEvent(state, 'Step 3: Top 5 advance to the Buzzer Final!', 'info');
}
function pauseOrStopRace(store, targetPhase) {
    const { state } = store;
    if (state.phase !== 'racing' && state.phase !== 'paused') {
        throw new GameActionError(409, 'Can only pause or stop while racing.');
    }
    if (!state.pausedAt) {
        state.pausedAt = Date.now();
    }
    state.phase = targetPhase;
    pushEvent(state, targetPhase === 'paused' ? 'SAFETY CAR — Every clock is paused' : 'RED FLAG — Race stopped by host', 'warning');
    notifyListeners(store);
}
function resumeRace(store) {
    const { state } = store;
    if (state.phase !== 'paused' && state.phase !== 'stopped') {
        throw new GameActionError(409, 'Race is not paused or stopped.');
    }
    const now = Date.now();
    if (state.pausedAt) {
        const delta = Math.max(0, now - state.pausedAt);
        state.totalPausedMs += delta;
        for (const p of activePlayersList(state)){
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
function advanceHostPhase(action = 'advance') {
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
    switch(state.phase){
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
        case 'podium':
            {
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
function updateHostConfig(body) {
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
        state.buzzer.promptCount = Math.max(min, Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BUZZER_PROMPTS"].length, Math.round(body.buzzerPromptCount)));
    }
    if (typeof body.buzzerPts === 'number' && [
        5,
        10,
        15,
        20
    ].includes(body.buzzerPts)) {
        state.buzzer.pts = body.buzzerPts;
    }
    if (typeof body.buzzerWrongPenalty === 'number' && [
        0,
        5,
        10
    ].includes(body.buzzerWrongPenalty)) {
        state.buzzer.wrongPenalty = body.buzzerWrongPenalty;
    }
    if (Array.isArray(body.lapsConfig)) {
        if (state.phase !== 'ready' && state.phase !== 'grid_open') {
            throw new GameActionError(409, 'Cannot change lap questions once the race has started.');
        }
        const validKinds = new Set([
            'words',
            'picture',
            'order',
            'tf'
        ]);
        const sanitized = body.lapsConfig.slice(0, 8).map((lap, idx)=>{
            const kind = validKinds.has(lap.kind) ? lap.kind : 'words';
            const maxAvail = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["QUESTION_BANK"][kind]?.length || 10;
            const name = String(lap.name || '').trim().slice(0, 24) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["defaultLapName"])(kind, idx);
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
        state.deck = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildRaceDeck"])(sanitized);
        pushEvent(state, `Updated race format: ${sanitized.length} laps, ${state.deck.length} questions`, 'neutral');
    }
    notifyListeners(store);
    return buildPublicState(null, 'host');
}
function setBroadcastMessage(rawText) {
    const store = getStore();
    const { state } = store;
    const text = String(rawText || '').trim().slice(0, MAX_MESSAGE_LEN);
    state.broadcastMessage = text ? {
        text,
        sentAt: Date.now()
    } : null;
    if (text) {
        pushEvent(state, `Host broadcast: "${text}"`, 'info');
    }
    notifyListeners(store);
    return buildPublicState(null, 'host');
}
function moderatePlayer(playerId, action, newName) {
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
        state.playerOrder = state.playerOrder.filter((id)=>id !== playerId);
        state.buzzer.eligibleIds = state.buzzer.eligibleIds.filter((id)=>id !== playerId);
        if (state.buzzer.winnerId === playerId) {
            state.buzzer.winnerId = null;
        }
        pushEvent(state, `Removed ${p.code} (${p.name}) from grid`, 'neutral');
    }
    notifyListeners(store);
    return buildPublicState(null, 'host');
}
function removePlayer(playerId) {
    return moderatePlayer(playerId, 'remove');
}
function clearBuzzerQuestionState(state) {
    state.buzzer.open = false;
    state.buzzer.openedAt = null;
    state.buzzer.winnerId = null;
    state.buzzer.buzzTimeMs = null;
    state.buzzer.buzzes = [];
    state.buzzer.outIds = [];
    state.buzzer.awarded = null;
    state.buzzer.pointsAwarded = false;
}
function awardBuzzerPoints(state, playerId, pts, why) {
    const p = state.players[playerId];
    if (!p) return;
    p.buzzerScore += pts;
    state.buzzer.log.unshift({
        id: p.id,
        code: p.code,
        pts,
        why
    });
    if (state.buzzer.log.length > 30) state.buzzer.log.length = 30;
}
function judgeBuzzer(action, options) {
    const store = getStore();
    const { state } = store;
    const b = state.buzzer;
    if (state.phase !== 'buzzer') {
        throw new GameActionError(409, 'Not in buzzer phase.');
    }
    if (action === 'swap' && options?.playerId && b.step === 'intro') {
        const idx = b.eligibleIds.indexOf(options.playerId);
        const standings = computeStandings(state);
        const nextCandidate = standings.find((s)=>!b.eligibleIds.includes(s.id) && !b.swappedIds.includes(s.id));
        if (idx >= 0 && nextCandidate) {
            b.swappedIds.push(options.playerId);
            if (state.players[options.playerId]) state.players[options.playerId].buzzerScore = 0;
            b.eligibleIds.splice(idx, 1, nextCandidate.id);
            if (state.players[nextCandidate.id]) state.players[nextCandidate.id].buzzerScore = 0;
            const orderMap = new Map(standings.map((s, i)=>[
                    s.id,
                    i
                ]));
            b.eligibleIds.sort((x, y)=>(orderMap.get(x) ?? 999) - (orderMap.get(y) ?? 999));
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
        const isCorrect = action === 'award' ? true : action === 'reopen' ? false : Boolean(options?.ok);
        const ansId = b.winnerId;
        if (ansId && state.players[ansId]) {
            if (isCorrect) {
                const pts = options?.points ?? b.pts;
                awardBuzzerPoints(state, ansId, pts, `Correct · Q${b.promptIndex + 1}`);
                b.awarded = {
                    id: ansId,
                    pts
                };
                b.pointsAwarded = true;
                b.open = false;
                b.step = 'reveal';
                b.stepStartedAt = Date.now();
                pushEvent(state, `+${pts} pts to ${state.players[ansId].held ? '•••' : state.players[ansId].code}!`, 'success');
            } else {
                if (b.wrongPenalty > 0) {
                    awardBuzzerPoints(state, ansId, -b.wrongPenalty, `Wrong · Q${b.promptIndex + 1}`);
                }
                b.outIds.push(ansId);
                const nextInLine = b.buzzes.find((z)=>!b.outIds.includes(z.id));
                if (nextInLine && state.players[nextInLine.id]) {
                    b.winnerId = nextInLine.id;
                    b.buzzTimeMs = nextInLine.timeMs;
                    b.step = 'locked';
                    b.stepStartedAt = Date.now();
                    pushEvent(state, `${state.players[ansId].code} wrong — turn passes to ${state.players[nextInLine.id].code}`, 'warning');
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
    } else if (action === 'reveal' && [
        'open',
        'locked'
    ].includes(b.step)) {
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
    } else if (action === 'extra' && b.step === 'done' && b.promptCount < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$questions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BUZZER_PROMPTS"].length) {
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
function resetStoreForTest() {
    const store = getStore();
    clearTimers(store);
    store.state = createInitialState();
}
}),"[project]/src/lib/questions.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BUZZER_PROMPTS",
    ()=>BUZZER_PROMPTS,
    "QUESTION_BANK",
    ()=>QUESTION_BANK,
    "buildRaceDeck",
    ()=>buildRaceDeck,
    "defaultLapName",
    ()=>defaultLapName
]);
function defaultLapName(kind, idx) {
    if (idx === 0 && kind === 'words') return 'The Straights';
    if (idx === 1 && kind === 'picture') return 'The Sectors';
    if (idx === 2 && kind === 'order') return 'Twisty Turns';
    const fallback = {
        words: 'Text Sprint',
        picture: 'Visual Sector',
        order: 'Order Chicane',
        tf: 'Quick Check'
    };
    return fallback[kind] || `Lap ${idx + 1}`;
}
const QUESTION_BANK = {
    // 14 text MCQs (10 used by default, 4 spare)
    words: [
        {
            id: 'w1',
            type: 'words',
            prompt: 'Which Python library is the standard for labelled tabular data (DataFrames)?',
            options: [
                'NumPy',
                'Matplotlib',
                'pandas',
                'Flask'
            ],
            answer: 2
        },
        {
            id: 'w2',
            type: 'words',
            prompt: 'Showing an LLM a few worked input → output examples inside the prompt is called…',
            options: [
                'Few-shot prompting',
                'Fine-tuning',
                'Distillation',
                'Quantization'
            ],
            answer: 0
        },
        {
            id: 'w3',
            type: 'words',
            prompt: 'Which SQL clause filters groups AFTER GROUP BY has aggregated them?',
            options: [
                'WHERE',
                'ORDER BY',
                'LIMIT',
                'HAVING'
            ],
            answer: 3
        },
        {
            id: 'w4',
            type: 'words',
            prompt: 'Which of these is a supervised learning task?',
            options: [
                'Grouping customers with K-Means',
                'Predicting prices from labelled sales',
                'Compressing features with PCA',
                'Finding topics in unlabelled text'
            ],
            answer: 1
        },
        {
            id: 'w5',
            type: 'words',
            prompt: 'Only 0.5% of transactions are fraud. Which metric is NOT fooled by that imbalance?',
            options: [
                'Accuracy',
                'Mean absolute error',
                'PR-AUC',
                'Training loss'
            ],
            answer: 2
        },
        {
            id: 'w6',
            type: 'words',
            prompt: 'Sampling an LLM with temperature above 1.0 does what to the next-token distribution?',
            options: [
                'Flattens it: rare tokens get likelier',
                'Sharpens it: the top token dominates',
                'Removes the softmax layer entirely',
                'Freezes the weights during sampling'
            ],
            answer: 0
        },
        {
            id: 'w7',
            type: 'words',
            prompt: 'In LoRA fine-tuning, what is actually trained?',
            options: [
                'All base model weights',
                'Only the tokenizer vocabulary',
                'Only the output softmax layer',
                'Small low-rank adapter matrices'
            ],
            answer: 3
        },
        {
            id: 'w8',
            type: 'words',
            prompt: 'What does KV caching save during LLM decoding?',
            options: [
                'Gradient computation in training',
                'Recomputing past keys and values',
                'Tokenizer lookups on every step',
                'Disk space for saved checkpoints'
            ],
            answer: 1
        },
        {
            id: 'w9',
            type: 'words',
            prompt: 'Why does attention divide QKᵀ by √d_k?',
            options: [
                'Stop big dot products saturating softmax',
                'Inject token position information',
                'Normalise activations across the batch',
                'Tie the Q and K weight matrices'
            ],
            answer: 0
        },
        {
            id: 'w10',
            type: 'words',
            prompt: 'Which RAG technique matches on small chunks but hands the LLM the larger parent section?',
            options: [
                'HyDE retrieval',
                'Cross-encoder reranking',
                'Parent-document retrieval',
                'Hybrid BM25 search'
            ],
            answer: 2
        },
        {
            id: 'w11',
            type: 'words',
            prompt: 'In an HNSW vector index, raising efSearch at query time gives you…',
            options: [
                'A smaller index on disk',
                'Faster index building',
                'Exact keyword matching',
                'Better recall, slower queries'
            ],
            answer: 3
        },
        {
            id: 'w12',
            type: 'words',
            prompt: 'In RLHF, what does the reward model learn from?',
            options: [
                'Unit-test pass rates only',
                'Human rankings of responses',
                'Next-token loss on web text',
                'GPU utilisation telemetry'
            ],
            answer: 1
        },
        {
            id: 'w13',
            type: 'words',
            prompt: 'FlashAttention is faster mainly because it…',
            options: [
                'Skips storing the N×N matrix in HBM',
                'Uses fewer attention heads per layer',
                'Drops the softmax step altogether',
                'Approximates attention by sampling'
            ],
            answer: 0
        },
        {
            id: 'w14',
            type: 'words',
            prompt: 'A Mixture-of-Experts model saves compute per token because…',
            options: [
                'Every expert runs at 4-bit',
                'Experts are merged at inference',
                'A router activates only a few experts',
                'Experts are chosen per user, not per token'
            ],
            answer: 2
        }
    ],
    // 10 image MCQs, easy -> hard. SVGs are unchanged; prompts and options are tightened.
    picture: [
        {
            id: 'p5',
            type: 'picture',
            prompt: 'How many HIDDEN layers does this feedforward network have?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Neural network with 3 input nodes, two columns of 4 hidden nodes, and 2 output nodes">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <g stroke="#2B3242" stroke-width="1">
          <line x1="60" y1="45" x2="140" y2="30"/><line x1="60" y1="45" x2="140" y2="60"/><line x1="60" y1="45" x2="140" y2="90"/><line x1="60" y1="45" x2="140" y2="120"/>
          <line x1="60" y1="75" x2="140" y2="30"/><line x1="60" y1="75" x2="140" y2="60"/><line x1="60" y1="75" x2="140" y2="90"/><line x1="60" y1="75" x2="140" y2="120"/>
          <line x1="60" y1="105" x2="140" y2="30"/><line x1="60" y1="105" x2="140" y2="60"/><line x1="60" y1="105" x2="140" y2="90"/><line x1="60" y1="105" x2="140" y2="120"/>
          <line x1="140" y1="30" x2="220" y2="30"/><line x1="140" y1="30" x2="220" y2="60"/><line x1="140" y1="60" x2="220" y2="60"/><line x1="140" y1="60" x2="220" y2="90"/>
          <line x1="140" y1="90" x2="220" y2="90"/><line x1="140" y1="90" x2="220" y2="120"/><line x1="140" y1="120" x2="220" y2="90"/><line x1="140" y1="120" x2="220" y2="120"/>
          <line x1="220" y1="30" x2="300" y2="60"/><line x1="220" y1="60" x2="300" y2="60"/><line x1="220" y1="90" x2="300" y2="90"/><line x1="220" y1="120" x2="300" y2="90"/>
        </g>
        <g fill="#4285F4"><circle cx="60" cy="45" r="9"/><circle cx="60" cy="75" r="9"/><circle cx="60" cy="105" r="9"/></g>
        <g fill="#1E2433" stroke="#9CA3B4" stroke-width="1.2">
          <circle cx="140" cy="30" r="9"/><circle cx="140" cy="60" r="9"/><circle cx="140" cy="90" r="9"/><circle cx="140" cy="120" r="9"/>
          <circle cx="220" cy="30" r="9"/><circle cx="220" cy="60" r="9"/><circle cx="220" cy="90" r="9"/><circle cx="220" cy="120" r="9"/>
        </g>
        <g fill="#34A853"><circle cx="300" cy="60" r="9"/><circle cx="300" cy="90" r="9"/></g>
        <text x="60" y="142" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">IN</text>
        <text x="300" y="142" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">OUT</text>
      </svg>`,
            options: [
                '1',
                '2',
                '3',
                '4'
            ],
            answer: 1
        },
        {
            id: 'p4',
            type: 'picture',
            prompt: 'Which activation function is this? (slope 0.01 for x < 0, slope 1 for x > 0)',
            svg: `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Piecewise linear activation with slight negative slope for x less than 0 and slope 1 for x greater than 0">
        <rect x="0" y="0" width="360" height="140" rx="8" fill="#0B0D12"/>
        <line x1="180" y1="14" x2="180" y2="126" stroke="#2B3242" stroke-width="1.2"/>
        <line x1="30" y1="90" x2="330" y2="90" stroke="#2B3242" stroke-width="1.2"/>
        <polyline points="46,104 180,90 296,22" fill="none" stroke="#4285F4" stroke-width="2.8"/>
        <circle cx="180" cy="90" r="3.5" fill="#FBBC04"/>
        <text x="72" y="82" fill="#9CA3B4" font-size="10" font-family="monospace">slope = 0.01</text>
        <text x="255" y="42" fill="#4285F4" font-size="10" font-family="monospace">slope = 1.0</text>
      </svg>`,
            options: [
                'Sigmoid',
                'Step function',
                'Softmax',
                'Leaky ReLU'
            ],
            answer: 3
        },
        {
            id: 'p2',
            type: 'picture',
            prompt: 'What is this spam filter’s PRECISION?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Confusion matrix: TP=40, FP=10, FN=20, TN=130">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <text x="154" y="20" fill="#9CA3B4" font-size="10" font-family="monospace">PREDICTED +</text>
        <text x="250" y="20" fill="#9CA3B4" font-size="10" font-family="monospace">PREDICTED -</text>
        <text x="22" y="64" fill="#9CA3B4" font-size="10" font-family="monospace">ACTUAL +</text>
        <text x="22" y="114" fill="#9CA3B4" font-size="10" font-family="monospace">ACTUAL -</text>
        <rect x="138" y="30" width="92" height="48" rx="4" fill="#13251B" stroke="#34A853" stroke-width="1.2"/>
        <text x="184" y="54" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">TP: 40</text>
        <text x="184" y="69" text-anchor="middle" fill="#34A853" font-size="9" font-family="monospace">Hit</text>
        <rect x="238" y="30" width="92" height="48" rx="4" fill="#1A1D26" stroke="#2B3242" stroke-width="1"/>
        <text x="284" y="54" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">FN: 20</text>
        <text x="284" y="69" text-anchor="middle" fill="#9CA3B4" font-size="9" font-family="monospace">Miss</text>
        <rect x="138" y="84" width="92" height="48" rx="4" fill="#2A1617" stroke="#EA4335" stroke-width="1.2"/>
        <text x="184" y="108" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">FP: 10</text>
        <text x="184" y="123" text-anchor="middle" fill="#EA4335" font-size="9" font-family="monospace">False Alarm</text>
        <rect x="238" y="84" width="92" height="48" rx="4" fill="#1A1D26" stroke="#2B3242" stroke-width="1"/>
        <text x="284" y="108" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">TN: 130</text>
        <text x="284" y="123" text-anchor="middle" fill="#9CA3B4" font-size="9" font-family="monospace">Clear</text>
      </svg>`,
            options: [
                '66.7% (40 / 60)',
                '80.0% (40 / 50)',
                '85.0% (170 / 200)',
                '20.0% (10 / 50)'
            ],
            answer: 1
        },
        {
            id: 'p1',
            type: 'picture',
            prompt: 'What does this loss curve show after epoch 6?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Training loss falling while validation loss rises after epoch 6">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <line x1="42" y1="20" x2="42" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="42" y1="122" x2="338" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="186" y1="22" x2="186" y2="122" stroke="#FBBC04" stroke-width="1" stroke-dasharray="4 4"/>
        <text x="192" y="34" fill="#FBBC04" font-size="10" font-family="monospace">Epoch 6</text>
        <path d="M 48 32 Q 130 92 330 112" fill="none" stroke="#4285F4" stroke-width="2.5"/>
        <path d="M 48 38 Q 135 88 186 76 T 330 34" fill="none" stroke="#EA4335" stroke-width="2.5"/>
        <text x="248" y="104" fill="#4285F4" font-size="10" font-family="sans-serif">Train loss</text>
        <text x="256" y="48" fill="#EA4335" font-size="10" font-family="sans-serif">Val loss</text>
        <text x="12" y="72" fill="#7D8596" font-size="9" font-family="monospace" transform="rotate(-90 12 72)">LOSS</text>
        <text x="172" y="140" fill="#7D8596" font-size="9" font-family="monospace">EPOCHS</text>
      </svg>`,
            options: [
                'Overfitting after epoch 6',
                'Underfitting from heavy L2',
                'Vanishing gradients',
                'Data leakage into validation'
            ],
            answer: 0
        },
        {
            id: 'p8',
            type: 'picture',
            prompt: 'Dots are repeated model predictions; the centre is the true value. Diagnosis?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Target bullseye with dots tightly clustered together in the upper right away from center">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <circle cx="180" cy="75" r="56" fill="none" stroke="#2B3242" stroke-width="1.5"/>
        <circle cx="180" cy="75" r="38" fill="none" stroke="#2B3242" stroke-width="1.5"/>
        <circle cx="180" cy="75" r="20" fill="none" stroke="#34A853" stroke-width="1.5"/>
        <circle cx="180" cy="75" r="4" fill="#34A853"/>
        <circle cx="212" cy="40" r="3.5" fill="#FBBC04"/>
        <circle cx="218" cy="45" r="3.5" fill="#FBBC04"/>
        <circle cx="209" cy="48" r="3.5" fill="#FBBC04"/>
        <circle cx="216" cy="36" r="3.5" fill="#FBBC04"/>
        <circle cx="222" cy="41" r="3.5" fill="#FBBC04"/>
        <text x="242" y="34" fill="#FBBC04" font-size="10" font-family="monospace">predictions</text>
        <text x="180" y="143" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">TRUE VALUE AT CENTER</text>
      </svg>`,
            options: [
                'Low bias, high variance',
                'High bias, high variance',
                'Low bias, low variance',
                'High bias, low variance'
            ],
            answer: 3
        },
        {
            id: 'p6',
            type: 'picture',
            prompt: 'Compared with Model B, what does the blue curve (Model A) show?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ROC curve comparing Model A AUC 0.92 above Model B AUC 0.71 and diagonal random baseline">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <line x1="60" y1="18" x2="60" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="60" y1="122" x2="310" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="60" y1="122" x2="310" y2="18" stroke="#636B7D" stroke-width="1.2" stroke-dasharray="4 4"/>
        <path d="M 60 122 Q 72 26 310 18" fill="none" stroke="#4285F4" stroke-width="2.8"/>
        <path d="M 60 122 Q 130 62 310 18" fill="none" stroke="#FBBC04" stroke-width="2.2"/>
        <text x="108" y="38" fill="#4285F4" font-size="10" font-family="monospace">Model A (0.92)</text>
        <text x="172" y="72" fill="#FBBC04" font-size="10" font-family="monospace">Model B (0.71)</text>
        <text x="185" y="140" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">FALSE POSITIVE RATE</text>
        <text x="20" y="72" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace" transform="rotate(-90 20 72)">TPR</text>
      </svg>`,
            options: [
                'Higher TPR at the same FPR',
                'Worse than random guessing',
                'Model B never misses a positive',
                'Both separate classes equally'
            ],
            answer: 0
        },
        {
            id: 'p7',
            type: 'picture',
            prompt: 'Why does the red gradient-descent path overshoot and diverge?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quadratic loss bowl with red zig-zagging arrows climbing upward out of the minimum">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <path d="M 60 22 Q 180 198 300 22" fill="none" stroke="#3B4354" stroke-width="2"/>
        <polyline points="168,108 205,94 134,82 238,56 96,36" fill="none" stroke="#EA4335" stroke-width="2.3"/>
        <circle cx="168" cy="108" r="3.5" fill="#EA4335"/>
        <circle cx="96" cy="36" r="4" fill="#EA4335"/>
        <text x="180" y="136" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">WEIGHT w (minimum at center)</text>
        <text x="242" y="42" fill="#EA4335" font-size="10" font-family="monospace">diverging!</text>
      </svg>`,
            options: [
                'Batch size is too large',
                'Weight decay is zero',
                'Learning rate is too high',
                'Too many dropout layers'
            ],
            answer: 2
        },
        {
            id: 'p9',
            type: 'picture',
            prompt: 'Why do these RAG chunks share the amber overlap?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Document split into Chunk 1 and Chunk 2 sharing an amber overlapping token window">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <rect x="24" y="24" width="312" height="26" rx="4" fill="#151821" stroke="#2B3242"/>
        <text x="180" y="41" text-anchor="middle" fill="#9CA3B4" font-size="10" font-family="monospace">SOURCE DOCUMENT (1,000 TOKENS)</text>
        <rect x="24" y="68" width="186" height="32" rx="4" fill="#131E33" stroke="#4285F4"/>
        <text x="98" y="88" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">CHUNK 1</text>
        <rect x="150" y="96" width="186" height="32" rx="4" fill="#13251B" stroke="#34A853"/>
        <text x="260" y="116" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">CHUNK 2</text>
        <rect x="150" y="68" width="60" height="60" rx="3" fill="#FBBC04" fill-opacity="0.24" stroke="#FBBC04" stroke-dasharray="3 2"/>
        <text x="180" y="143" text-anchor="middle" fill="#FBBC04" font-size="9.5" font-family="monospace">OVERLAP (50 tokens)</text>
      </svg>`,
            options: [
                'Encrypt PII in the vector store',
                'Double the embedding dimensions',
                'Skip the similarity search step',
                'Keep context across the boundary'
            ],
            answer: 3
        },
        {
            id: 'p3',
            type: 'picture',
            prompt: 'What happens at the missing step [ ? ] in this agent tool-calling loop?',
            svg: `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prompt to Model Decision to Unknown Stage back to Final Answer">
        <rect x="0" y="0" width="360" height="140" rx="8" fill="#0B0D12"/>
        <rect x="14" y="46" width="70" height="42" rx="6" fill="#151821" stroke="#2E3648"/>
        <text x="49" y="71" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="sans-serif">User Prompt</text>
        <line x1="84" y1="67" x2="104" y2="67" stroke="#636B7D" stroke-width="1.5"/>
        <polygon points="104,63 111,67 104,71" fill="#636B7D"/>
        <rect x="112" y="46" width="76" height="42" rx="6" fill="#151821" stroke="#4285F4"/>
        <text x="150" y="64" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="sans-serif">LLM Emits</text>
        <text x="150" y="78" text-anchor="middle" fill="#4285F4" font-size="10" font-family="monospace">tool_call</text>
        <line x1="188" y1="67" x2="208" y2="67" stroke="#636B7D" stroke-width="1.5"/>
        <polygon points="208,63 215,67 208,71" fill="#636B7D"/>
        <rect x="216" y="46" width="70" height="42" rx="6" fill="#231D0E" stroke="#FBBC04"/>
        <text x="251" y="71" text-anchor="middle" fill="#FBBC04" font-size="13" font-weight="bold" font-family="monospace">[ ? ]</text>
        <path d="M 251 88 L 251 114 L 150 114 L 150 93" fill="none" stroke="#34A853" stroke-width="1.5"/>
        <polygon points="146,95 150,88 154,95" fill="#34A853"/>
        <text x="200" y="128" text-anchor="middle" fill="#34A853" font-size="9" font-family="monospace">tool_response</text>
        <rect x="300" y="46" width="48" height="42" rx="6" fill="#151821" stroke="#2E3648"/>
        <text x="324" y="65" text-anchor="middle" fill="#F5F7FA" font-size="9" font-family="sans-serif">Final</text>
        <text x="324" y="78" text-anchor="middle" fill="#F5F7FA" font-size="9" font-family="sans-serif">Reply</text>
      </svg>`,
            options: [
                'Re-tokenize the system prompt',
                'Fine-tune the adapter weights',
                'The app executes the function',
                'Rebuild the vector index'
            ],
            answer: 2
        },
        {
            id: 'p10',
            type: 'picture',
            prompt: 'This split turns a 50/50 node (Gini 0.50) into two pure leaves (Gini 0.00). What is the Gini reduction?',
            svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision tree root with Gini 0.50 splitting evenly into Left leaf Gini 0.00 and Right leaf Gini 0.00">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <rect x="115" y="16" width="130" height="38" rx="6" fill="#151821" stroke="#4285F4"/>
        <text x="180" y="33" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">n=100 (50+, 50-)</text>
        <text x="180" y="47" text-anchor="middle" fill="#FBBC04" font-size="10" font-family="monospace">Gini = 0.50</text>
        <line x1="150" y1="54" x2="90" y2="90" stroke="#636B7D" stroke-width="1.5"/>
        <line x1="210" y1="54" x2="270" y2="90" stroke="#636B7D" stroke-width="1.5"/>
        <rect x="26" y="90" width="128" height="40" rx="6" fill="#13251B" stroke="#34A853"/>
        <text x="90" y="108" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">n=50 (50+, 0-)</text>
        <text x="90" y="122" text-anchor="middle" fill="#34A853" font-size="10" font-family="monospace">Gini = 0.00</text>
        <rect x="206" y="90" width="128" height="40" rx="6" fill="#13251B" stroke="#34A853"/>
        <text x="270" y="108" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">n=50 (0+, 50-)</text>
        <text x="270" y="122" text-anchor="middle" fill="#34A853" font-size="10" font-family="monospace">Gini = 0.00</text>
      </svg>`,
            options: [
                '0.00',
                '0.25',
                '0.50',
                '1.00'
            ],
            answer: 2
        }
    ],
    // 7 ordering questions (5 used by default, 2 spare). Items are listed in the CORRECT order;
    // the game shuffles them per question.
    order: [
        {
            id: 'o1',
            type: 'order',
            prompt: 'Put the standard machine learning workflow in order:',
            items: [
                'Collect raw data',
                'Clean and split the data',
                'Train a model',
                'Evaluate on the held-out test set',
                'Deploy and monitor'
            ]
        },
        {
            id: 'o2',
            type: 'order',
            prompt: 'Order one neural-network training step:',
            items: [
                'Forward pass',
                'Compute the loss',
                'Backward pass (gradients)',
                'Optimizer updates the weights'
            ]
        },
        {
            id: 'o3',
            type: 'order',
            prompt: 'Order a RAG request from question to answer:',
            items: [
                'Embed the user query',
                'Retrieve top-k chunks from the vector store',
                'Add the chunks to the prompt',
                'LLM writes a grounded answer'
            ]
        },
        {
            id: 'o4',
            type: 'order',
            prompt: 'Order how SQL logically executes these clauses:',
            items: [
                'FROM',
                'WHERE',
                'GROUP BY',
                'SELECT',
                'ORDER BY'
            ]
        },
        {
            id: 'o5',
            type: 'order',
            prompt: 'Order the stages of building an aligned LLM:',
            items: [
                'Pre-train on web-scale text',
                'Supervised fine-tune on instruction pairs',
                'Train a reward model on human rankings',
                'Optimise the policy with RL (RLHF)'
            ]
        },
        {
            id: 'o6',
            type: 'order',
            prompt: 'Order one tool-calling round trip in an AI agent:',
            items: [
                'User sends a prompt',
                'Model emits a function call',
                'App executes the function',
                'Result is sent back to the model',
                'Model writes the final answer'
            ]
        },
        {
            id: 'o7',
            type: 'order',
            prompt: 'Order a single self-attention pass:',
            items: [
                'Project inputs into Q, K and V',
                'Score with QKᵀ / √d_k',
                'Softmax into attention weights',
                'Take the weighted sum of V'
            ]
        }
    ],
    // 8 spare True/False questions (used if the host adds a "Quick Check" lap)
    tf: [
        {
            id: 't1',
            type: 'tf',
            prompt: 'True or False: Sampling temperature above 1.0 flattens the token distribution, so unlikely tokens become more probable.',
            options: [
                'True',
                'False'
            ],
            answer: 0
        },
        {
            id: 't2',
            type: 'tf',
            prompt: 'True or False: Cosine similarity changes when you scale an embedding vector to twice its length.',
            options: [
                'True',
                'False'
            ],
            answer: 1
        },
        {
            id: 't3',
            type: 'tf',
            prompt: 'True or False: Fitting a feature scaler on the full dataset before the train/test split causes data leakage.',
            options: [
                'True',
                'False'
            ],
            answer: 0
        },
        {
            id: 't4',
            type: 'tf',
            prompt: 'True or False: Standard dropout is still active when you run a trained model for inference.',
            options: [
                'True',
                'False'
            ],
            answer: 1
        },
        {
            id: 't5',
            type: 'tf',
            prompt: 'True or False: Training for more epochs can never hurt validation performance.',
            options: [
                'True',
                'False'
            ],
            answer: 1
        },
        {
            id: 't6',
            type: 'tf',
            prompt: 'True or False: A model that always predicts the majority class can score 99% accuracy on a 99/1 imbalanced dataset.',
            options: [
                'True',
                'False'
            ],
            answer: 0
        },
        {
            id: 't7',
            type: 'tf',
            prompt: 'True or False: BM25 ranks documents using keyword statistics, not embeddings.',
            options: [
                'True',
                'False'
            ],
            answer: 0
        },
        {
            id: 't8',
            type: 'tf',
            prompt: 'True or False: A Transformer gives the word "bank" the same vector in "river bank" and "bank loan".',
            options: [
                'True',
                'False'
            ],
            answer: 1
        }
    ]
};
const BUZZER_PROMPTS = [
    {
        id: 'b1',
        prompt: 'What does GPT stand for?',
        hint: 'Generative Pre-trained Transformer'
    },
    {
        id: 'b2',
        prompt: 'Which SQL keyword removes duplicate rows from a result?',
        hint: 'DISTINCT'
    },
    {
        id: 'b3',
        prompt: 'Which metric is the harmonic mean of precision and recall?',
        hint: 'F1 score'
    },
    {
        id: 'b4',
        prompt: 'A model that memorises its training data but fails on new data is…?',
        hint: 'Overfitting'
    },
    {
        id: 'b5',
        prompt: 'Which popular optimizer’s name comes from "Adaptive Moment Estimation"?',
        hint: 'Adam'
    },
    {
        id: 'b6',
        prompt: 'Name the 2017 Google paper that introduced the Transformer.',
        hint: 'Attention Is All You Need'
    },
    {
        id: 'b7',
        prompt: 'What is the name of Google’s open-weights model family built from Gemini research?',
        hint: 'Gemma'
    },
    {
        id: 'b8',
        prompt: 'In attention, what do Q, K and V stand for?',
        hint: 'Query, Key, Value'
    }
];
function createShuffledOrder(items, seedStr) {
    const indexed = items.map((label, canonicalIndex)=>({
            label,
            canonicalIndex
        }));
    let hash = 0;
    for(let i = 0; i < seedStr.length; i++){
        hash = hash * 31 + seedStr.charCodeAt(i) >>> 0;
    }
    for(let i = indexed.length - 1; i > 0; i--){
        hash = hash * 1664525 + 1013904223 >>> 0;
        const j = hash % (i + 1);
        [indexed[i], indexed[j]] = [
            indexed[j],
            indexed[i]
        ];
    }
    const same = indexed.every((item, idx)=>item.canonicalIndex === idx);
    if (same && indexed.length > 1) {
        [indexed[0], indexed[1]] = [
            indexed[1],
            indexed[0]
        ];
    }
    return indexed;
}
function buildRaceDeck(lapsConfig) {
    const deck = [];
    const usedIds = new Set();
    lapsConfig.forEach((lap, idx)=>{
        const lapNumber = idx + 1;
        const lapName = (lap.name || '').trim() || defaultLapName(lap.kind, idx);
        const pool = QUESTION_BANK[lap.kind] || QUESTION_BANK.words;
        let picked = 0;
        for(let i = 0; i < lap.count; i++){
            let candidate = pool.find((q)=>!usedIds.has(q.id));
            if (!candidate) {
                candidate = pool[i % pool.length];
            }
            usedIds.add(candidate.id);
            picked++;
            const instanceId = `L${lapNumber}-Q${picked}-${candidate.id}`;
            if (candidate.type === 'order') {
                deck.push({
                    id: candidate.id,
                    instanceId,
                    lap: lapNumber,
                    lapName,
                    lapKind: lap.kind,
                    type: 'order',
                    prompt: candidate.prompt,
                    items: candidate.items,
                    shuffledItems: createShuffledOrder(candidate.items, instanceId)
                });
            } else {
                deck.push({
                    id: candidate.id,
                    instanceId,
                    lap: lapNumber,
                    lapName,
                    lapKind: lap.kind,
                    type: candidate.type,
                    prompt: candidate.prompt,
                    svg: candidate.svg,
                    options: candidate.options,
                    answer: candidate.answer
                });
            }
        }
    });
    return deck;
}
})]})(),"[externals]/assert [external] (assert, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),"[externals]/buffer [external] (buffer, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/os [external] (os, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),"[externals]/stream [external] (stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),"[externals]/util [external] (util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),"[externals]/zlib [external] (zlib, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__04baak5hnj_fy._.js.map