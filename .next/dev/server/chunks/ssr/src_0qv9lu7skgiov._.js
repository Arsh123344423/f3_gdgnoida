(()=>{"use strict";module.exports=["[project]/src/app/host/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>HostPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$F3Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/F3Header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useF3State.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const PRESET_MESSAGES = [
    'Last lap, push!',
    'Wi-Fi is slow, hang tight',
    'Pizza outside after the race',
    'Podium in 2 minutes'
];
function HostPage() {
    const { state, setState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useF3State"])('host');
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('live');
    const [msgInput, setMsgInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [draftLaps, setDraftLaps] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [errorMsg, setErrorMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [armedKey, setArmedKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [renamingId, setRenamingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [renameValue, setRenameValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const phase = state?.phase || 'ready';
    const lockedLaps = phase !== 'ready' && phase !== 'grid_open';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!state) return;
        if (!draftLaps || lockedLaps) {
            setDraftLaps(state.lapsConfig.map((l)=>({
                    ...l
                })));
        }
    }, [
        state,
        lockedLaps,
        draftLaps
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!armedKey) return;
        const t = setTimeout(()=>setArmedKey(null), 3000);
        return ()=>clearTimeout(t);
    }, [
        armedKey
    ]);
    async function runAction(fn) {
        setErrorMsg('');
        try {
            const updated = await fn();
            setState(updated);
        } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Action failed');
        }
    }
    function armOrRun(key, fn) {
        if (armedKey === key) {
            setArmedKey(null);
            runAction(fn);
        } else {
            setArmedKey(key);
        }
    }
    const bz = state?.buzzer;
    const bzStep = bz?.step || 'intro';
    const answerer = bz?.winnerId ? state?.standings.find((s)=>s.id === bz.winnerId) || null : null;
    function getHeroMeta() {
        const stepsHasBuzzer = Boolean(state?.buzzerEnabled || bz?.ran);
        const racingCount = state?.onTrackCount ?? 0;
        if (phase === 'ready') {
            return {
                heading: 'READY',
                desc: 'Open the grid when people are in the room.',
                btnTitle: 'OPEN THE GRID',
                btnSub: 'The QR code goes up on the big screen',
                arrow: '→',
                disabled: false,
                tone: 'default',
                onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance')),
                stepIdx: 0
            };
        }
        if (phase === 'grid_open') {
            return {
                heading: 'GRID OPEN',
                desc: `${state?.playerCount || 0} ${state?.playerCount === 1 ? 'racer is' : 'racers are'} scanning the QR and joining.`,
                btnTitle: 'START THE RACE',
                btnSub: 'Five red lights, then go',
                arrow: '→',
                disabled: false,
                tone: 'default',
                onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance')),
                stepIdx: 1
            };
        }
        if (phase === 'lights') {
            return {
                heading: 'LIGHTS',
                desc: `Red lights ${state?.lightsLit || 0} of 5 lit — race starts automatically.`,
                btnTitle: 'LIGHTS ARE ON...',
                btnSub: 'The race starts by itself',
                arrow: '',
                disabled: true,
                tone: 'default',
                onClick: ()=>{},
                stepIdx: 1
            };
        }
        if (phase === 'racing' || phase === 'paused' || phase === 'stopped') {
            const heading = phase === 'paused' ? 'PAUSED' : phase === 'stopped' ? 'STOPPED' : 'RACING';
            const desc = phase === 'paused' ? 'Safety car. Every clock is frozen.' : phase === 'stopped' ? 'Red flag. Restart the race or end it.' : `${state?.finishedCount || 0} of ${state?.playerCount || 0} finished.`;
            const isArmed = armedKey === 'end_race';
            return {
                heading,
                desc,
                btnTitle: isArmed ? 'TAP AGAIN TO CONFIRM' : 'END THE RACE',
                btnSub: isArmed ? `${racingCount} still racing will get DNF` : 'Anyone still racing gets DNF',
                arrow: '→',
                disabled: false,
                tone: 'danger',
                confirmKey: 'end_race',
                onClick: ()=>armOrRun('end_race', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance', {
                            action: 'advance'
                        })),
                stepIdx: 1
            };
        }
        if (phase === 'finished') {
            return {
                heading: 'FINISHED',
                desc: state?.buzzerEnabled ? 'Results are locked. The top 5 are ready for the buzzer final.' : 'Results are locked. Show the podium!',
                btnTitle: state?.buzzerEnabled ? 'START THE BUZZER ROUND' : 'SHOW THE PODIUM',
                btnSub: state?.buzzerEnabled ? 'The top 5 go to the final' : 'Top 3 on the big screen',
                arrow: '→',
                disabled: false,
                tone: 'default',
                onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance')),
                stepIdx: 2
            };
        }
        if (phase === 'buzzer' && bz) {
            const idx = 2;
            if (bzStep === 'intro') {
                return {
                    heading: 'THE FINAL FIVE',
                    desc: 'Finalists are on the big screen. Swap anyone who left.',
                    btnTitle: 'GO TO QUESTION 1',
                    btnSub: 'The finalists are on the big screen',
                    arrow: '→',
                    disabled: false,
                    tone: 'default',
                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                action: 'next'
                            })),
                    stepIdx: idx
                };
            }
            if (bzStep === 'ready') {
                return {
                    heading: `QUESTION ${bz.promptIndex + 1}`,
                    desc: 'Hidden on the big screen. Show it when the room is ready.',
                    btnTitle: 'SHOW THE QUESTION',
                    btnSub: '3, 2, 1, then the buzzers open',
                    arrow: '→',
                    disabled: false,
                    tone: 'default',
                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                action: 'show'
                            })),
                    stepIdx: idx
                };
            }
            if (bzStep === 'count') {
                return {
                    heading: '3 · 2 · 1',
                    desc: 'The question and buzzers come on together.',
                    btnTitle: '3 · 2 · 1...',
                    btnSub: 'The buzzers open in a moment',
                    arrow: '',
                    disabled: true,
                    tone: 'default',
                    onClick: ()=>{},
                    stepIdx: idx
                };
            }
            if (bzStep === 'open') {
                return {
                    heading: 'BUZZERS OPEN',
                    desc: 'Waiting for the first buzz.',
                    btnTitle: 'BUZZERS ARE OPEN',
                    btnSub: 'Waiting for the first buzz',
                    arrow: '',
                    disabled: true,
                    tone: 'default',
                    onClick: ()=>{},
                    stepIdx: idx
                };
            }
            if (bzStep === 'locked') {
                const codeLabel = answerer ? answerer.held ? '•••' : answerer.code : '';
                return {
                    heading: `${codeLabel} BUZZED`,
                    desc: `${answerer ? answerer.held ? 'Racer' : answerer.name : ''} answers out loud. You judge.`,
                    btnTitle: `CORRECT · +${bz.pts} TO ${codeLabel}`,
                    btnSub: 'They answer out loud. Was it right?',
                    arrow: '→',
                    disabled: false,
                    tone: 'go',
                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                action: 'judge',
                                ok: true
                            })),
                    stepIdx: idx
                };
            }
            if (bzStep === 'reveal') {
                const moreLeft = bz.promptIndex + 1 < bz.totalPrompts;
                return {
                    heading: 'ANSWER SHOWN',
                    desc: bz.awarded ? `+${bz.awarded.pts} to ${bz.awarded.name}.` : 'No points this time.',
                    btnTitle: moreLeft ? `GO TO QUESTION ${bz.promptIndex + 2}` : 'SHOW FINAL SCORES',
                    btnSub: moreLeft ? `${bz.totalPrompts - bz.promptIndex - 1} more to play` : 'That was the last question',
                    arrow: '→',
                    disabled: false,
                    tone: 'default',
                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                action: moreLeft ? 'next' : 'finish'
                            })),
                    stepIdx: idx
                };
            }
            return {
                heading: 'FINAL SCORES',
                desc: 'Fix any score, or play a tie-break, then show the podium.',
                btnTitle: 'SHOW THE PODIUM',
                btnSub: 'Buzzer champions on the big screen',
                arrow: '→',
                disabled: false,
                tone: 'default',
                onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance')),
                stepIdx: idx
            };
        }
        const isRestartArmed = armedKey === 'new_race';
        return {
            heading: 'PODIUM',
            desc: 'The top 3 are on the big screen.',
            btnTitle: isRestartArmed ? 'TAP AGAIN TO CONFIRM' : 'NEW RACE',
            btnSub: isRestartArmed ? 'All racers are cleared' : 'Clears the racers, keeps the questions',
            arrow: '→',
            disabled: false,
            tone: isRestartArmed ? 'danger' : 'default',
            onClick: ()=>armOrRun('new_race', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance')),
            stepIdx: stepsHasBuzzer ? 3 : 2
        };
    }
    const hero = getHeroMeta();
    const progressSteps = state?.buzzerEnabled || bz?.ran ? [
        'Open grid',
        'Race',
        'Buzzer final',
        'Podium'
    ] : [
        'Open grid',
        'Race',
        'Podium'
    ];
    const heldPlayers = (state?.standings || []).filter((s)=>s.held);
    const okPlayers = (state?.standings || []).filter((s)=>!s.held);
    const availableCounts = state?.availableCounts || {
        words: 10,
        picture: 10,
        order: 5,
        tf: 4
    };
    const clockLabelOverride = phase === 'buzzer' ? 'Question' : 'Race clock';
    const clockTextOverride = phase === 'buzzer' && bz ? bzStep === 'intro' ? '—' : bzStep === 'done' ? 'Done' : `${bz.promptIndex + 1}/${bz.totalPrompts}` : undefined;
    const renderBuzzerJudgeDesk = ()=>{
        if (!state || !bz) return null;
        const finalists = bz.eligibleIds.map((id)=>state.standings.find((s)=>s.id === id)).filter((s)=>Boolean(s));
        const canSwap = state.standings.some((s)=>!bz.eligibleIds.includes(s.id) && !bz.swappedIds.includes(s.id));
        const ord = [
            '1st',
            '2nd',
            '3rd',
            '4th',
            '5th'
        ];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "card panel-section",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "judge-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 10
                        },
                        children: bzStep === 'intro' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "panel-title",
                                    children: "Finalists"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 323,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "phase-desc",
                                    children: "Someone left the room? Swap them. The next racer in the ranking takes the seat."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 324,
                                    columnNumber: 17
                                }, this),
                                finalists.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "judge-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "driver-code p1",
                                                children: f.held ? '•••' : f.code
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 329,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    flex: 1,
                                                    fontWeight: 500
                                                },
                                                children: f.held ? 'Name hidden' : f.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 330,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono",
                                                style: {
                                                    fontSize: 12,
                                                    color: 'var(--text-muted)'
                                                },
                                                children: [
                                                    "P",
                                                    f.pos
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 333,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-secondary",
                                                type: "button",
                                                disabled: !canSwap,
                                                onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                            action: 'swap',
                                                            playerId: f.id
                                                        })),
                                                children: "Swap"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 336,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, f.id, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 328,
                                        columnNumber: 19
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/host/page.tsx",
                            lineNumber: 322,
                            columnNumber: 15
                        }, this) : bzStep === 'done' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "panel-title",
                                    children: "Final order"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 353,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "phase-desc",
                                    children: "Equal scores: the better race position goes first. Or play a tie-break."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 354,
                                    columnNumber: 17
                                }, this),
                                finalists.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "judge-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "driver-code p1",
                                                children: f.held ? '•••' : f.code
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 359,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    flex: 1,
                                                    fontWeight: 500
                                                },
                                                children: f.held ? 'Name hidden' : f.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 360,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono",
                                                style: {
                                                    fontSize: 12,
                                                    color: 'var(--text-secondary)'
                                                },
                                                children: [
                                                    "P",
                                                    i + 1,
                                                    " · ",
                                                    f.buzzerScore,
                                                    " pts"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 363,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, f.id, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 358,
                                        columnNumber: 19
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/host/page.tsx",
                            lineNumber: 352,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mono",
                                    style: {
                                        fontSize: 11,
                                        color: [
                                            'open',
                                            'locked',
                                            'reveal'
                                        ].includes(bzStep) ? 'var(--accent-green)' : 'var(--text-muted)'
                                    },
                                    children: [
                                        'open',
                                        'locked',
                                        'reveal'
                                    ].includes(bzStep) ? '● ON THE BIG SCREEN' : '○ HIDDEN FROM THE BIG SCREEN'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 371,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: 18,
                                        fontWeight: 600,
                                        lineHeight: 1.3
                                    },
                                    children: bz.prompt
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 376,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "host-answer-box",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mono",
                                            style: {
                                                fontSize: 11,
                                                color: 'var(--text-muted)'
                                            },
                                            children: [
                                                "Answer · ",
                                                bzStep === 'reveal' ? 'now on the big screen' : 'only you see this'
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 380,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: bz.hint || ''
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 383,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 379,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mono",
                                    style: {
                                        fontSize: 11,
                                        color: 'var(--text-muted)',
                                        marginTop: 4
                                    },
                                    children: "BUZZ ORDER"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 385,
                                    columnNumber: 17
                                }, this),
                                bz.buzzes.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "phase-desc",
                                    children: bzStep === 'open' ? 'Waiting for the first buzz...' : bzStep === 'reveal' ? 'Nobody buzzed.' : 'Buzzes appear here, fastest first.'
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 389,
                                    columnNumber: 19
                                }, this) : bz.buzzes.map((entry, idx)=>{
                                    const isOut = bz.outIds.includes(entry.id);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "judge-row",
                                        style: {
                                            opacity: isOut ? 0.42 : 1,
                                            textDecoration: isOut ? 'line-through' : 'none'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "driver-code",
                                                children: entry.held ? '•••' : entry.code
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 408,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    flex: 1
                                                },
                                                children: [
                                                    ord[idx] || `${idx + 1}th`,
                                                    " · ",
                                                    entry.held ? 'Hidden' : entry.name
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 409,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono",
                                                style: {
                                                    fontSize: 12,
                                                    color: 'var(--text-secondary)'
                                                },
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDurationMs"])(entry.timeMs)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 412,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, entry.id, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 400,
                                        columnNumber: 23
                                    }, this);
                                })
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/host/page.tsx",
                            lineNumber: 370,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 320,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "panel-title",
                                        children: "Scores"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 425,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mono",
                                        style: {
                                            fontSize: 11,
                                            color: 'var(--text-muted)'
                                        },
                                        children: [
                                            "+",
                                            bz.pts,
                                            " right",
                                            bz.wrongPenalty ? ` · -${bz.wrongPenalty} wrong` : ''
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 426,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 424,
                                columnNumber: 13
                            }, this),
                            finalists.map((f)=>{
                                const isAnswering = bzStep === 'locked' && bz.winnerId === f.id;
                                const isOut = bz.outIds.includes(f.id);
                                const qIdx = bz.buzzes.findIndex((z)=>z.id === f.id);
                                const badge = bzStep === 'reveal' && bz.awarded?.id === f.id ? 'Correct' : isOut ? 'Out' : isAnswering ? 'Answering' : bzStep === 'locked' && qIdx >= 0 ? `${ord[qIdx]} in line` : '';
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `score-adjust-row ${isAnswering ? 'answering' : ''} ${isOut ? 'out' : ''}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 8,
                                                minWidth: 0
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `driver-code ${isAnswering ? 'p1' : ''}`,
                                                    children: f.held ? '•••' : f.code
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 450,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        fontWeight: 500,
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis'
                                                    },
                                                    children: f.held ? 'Hidden' : f.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 453,
                                                    columnNumber: 21
                                                }, this),
                                                badge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mono",
                                                    style: {
                                                        fontSize: 10,
                                                        color: 'var(--accent-blue)'
                                                    },
                                                    children: badge
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 464,
                                                    columnNumber: 23
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 449,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pts-btn-group",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "pts-btn neg",
                                                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                                action: 'points',
                                                                playerId: f.id,
                                                                delta: -5
                                                            })),
                                                    children: "-5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 470,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    className: "mono",
                                                    style: {
                                                        minWidth: 34,
                                                        textAlign: 'center'
                                                    },
                                                    children: f.buzzerScore
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 485,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "pts-btn pos",
                                                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                                action: 'points',
                                                                playerId: f.id,
                                                                delta: 5
                                                            })),
                                                    children: "+5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 488,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "pts-btn pos",
                                                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                                action: 'points',
                                                                playerId: f.id,
                                                                delta: 10
                                                            })),
                                                    children: "+10"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 503,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 469,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, f.id, true, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 445,
                                    columnNumber: 17
                                }, this);
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: 8,
                                    paddingTop: 8,
                                    borderTop: '1px solid var(--border-hairline)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "phase-desc",
                                        style: {
                                            fontSize: 12
                                        },
                                        children: bz.log[0] ? `Last: ${bz.log[0].pts > 0 ? '+' : ''}${bz.log[0].pts} ${bz.log[0].code} · ${bz.log[0].why}` : 'No points given yet.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 532,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn-secondary",
                                        type: "button",
                                        disabled: bz.log.length === 0,
                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                    action: 'undo'
                                                })),
                                        children: "Undo last"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 537,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 522,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 423,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/host/page.tsx",
                lineNumber: 319,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/host/page.tsx",
            lineNumber: 318,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$F3Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["F3Header"], {
                subtitle: "Race control",
                phase: phase,
                clockSeconds: state?.clockSeconds ?? 0,
                clockLabelOverride: clockLabelOverride,
                clockTextOverride: clockTextOverride,
                showClock: true
            }, void 0, false, {
                fileName: "[project]/src/app/host/page.tsx",
                lineNumber: 556,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "host-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card control-hero",
                        "aria-label": "Race control",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "control-hero-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "now-label",
                                                children: "Now"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 569,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "display-italic phase-heading",
                                                children: hero.heading
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 570,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "phase-desc",
                                                children: hero.desc
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 571,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 568,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 10
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: `btn-secondary ${armedKey === 'reset_all' ? 'armed-warn' : ''}`,
                                            type: "button",
                                            onClick: ()=>armOrRun('reset_all', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance', {
                                                        action: 'reset'
                                                    })),
                                            children: armedKey === 'reset_all' ? 'Tap again to restart' : 'Restart'
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 574,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 573,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 567,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "stage-track",
                                style: {
                                    gridTemplateColumns: `repeat(${progressSteps.length}, 1fr)`
                                },
                                "aria-label": "Race progress",
                                children: progressSteps.map((label, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `stage-step ${idx < hero.stepIdx ? 'done' : idx === hero.stepIdx ? 'active' : ''}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "stage-bar"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 600,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "stage-name",
                                                children: label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 601,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, label, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 594,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 588,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: `big-action-btn ${hero.tone === 'danger' ? 'danger' : hero.tone === 'go' ? 'go' : ''} ${armedKey === 'end_race' || armedKey === 'new_race' ? 'armed' : ''}`,
                                type: "button",
                                disabled: hero.disabled,
                                onClick: hero.onClick,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "big-action-title",
                                                children: hero.btnTitle
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 615,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "big-action-sub",
                                                children: hero.btnSub
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 616,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 614,
                                        columnNumber: 13
                                    }, this),
                                    hero.arrow ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "big-action-arrow",
                                        "aria-hidden": "true",
                                        children: hero.arrow
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 619,
                                        columnNumber: 15
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 606,
                                columnNumber: 11
                            }, this),
                            phase === 'racing' || phase === 'paused' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sec-controls",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn-secondary warn-text",
                                        type: "button",
                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance', {
                                                    action: phase === 'paused' ? 'resume' : 'pause'
                                                })),
                                        children: phase === 'paused' ? 'Resume race' : 'Pause · safety car'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 628,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn-secondary danger-text",
                                        type: "button",
                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance', {
                                                    action: 'stop'
                                                })),
                                        children: "Stop · red flag"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 641,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 627,
                                columnNumber: 13
                            }, this) : null,
                            phase === 'stopped' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sec-controls",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn-secondary go-text",
                                    type: "button",
                                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/advance', {
                                                action: 'resume'
                                            })),
                                    children: "Restart the race"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 655,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 654,
                                columnNumber: 13
                            }, this) : null,
                            phase === 'buzzer' && bzStep === 'locked' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sec-controls",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn-secondary danger-text",
                                        type: "button",
                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                    action: 'judge',
                                                    ok: false
                                                })),
                                        children: [
                                            "Wrong",
                                            bz?.wrongPenalty ? ` · -${bz.wrongPenalty}` : '',
                                            " · next in line"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 669,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn-secondary warn-text",
                                        type: "button",
                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                    action: 'reveal'
                                                })),
                                        children: "Skip · show answer"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 680,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 668,
                                columnNumber: 13
                            }, this) : null,
                            phase === 'buzzer' && bzStep === 'open' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sec-controls",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn-secondary warn-text",
                                    type: "button",
                                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                action: 'reveal'
                                            })),
                                    children: "Nobody knows · show answer"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 694,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 693,
                                columnNumber: 13
                            }, this) : null,
                            phase === 'buzzer' && bzStep === 'done' && bz && bz.totalPrompts < bz.maxPrompts ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sec-controls",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn-secondary warn-text",
                                    type: "button",
                                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/buzzer-judge', {
                                                action: 'extra'
                                            })),
                                    children: "Tie-break · one more question"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 708,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 707,
                                columnNumber: 13
                            }, this) : null,
                            errorMsg ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "error-inline",
                                children: errorMsg
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 720,
                                columnNumber: 23
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 566,
                        columnNumber: 9
                    }, this),
                    state && state.heldCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "held-alert",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        style: {
                                            color: 'var(--accent-amber)'
                                        },
                                        children: [
                                            state.heldCount,
                                            " ",
                                            state.heldCount === 1 ? 'name' : 'names',
                                            " to check"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 726,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            color: 'var(--text-secondary)',
                                            marginLeft: 8,
                                            fontSize: 13
                                        },
                                        children: "Hidden on the big screen as •••"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 729,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 725,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn-secondary",
                                type: "button",
                                onClick: ()=>setActiveTab('players'),
                                children: "Check →"
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 733,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 724,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "host-tabs",
                        role: "tablist",
                        "aria-label": "Host sections",
                        children: [
                            [
                                'live',
                                'Live'
                            ],
                            [
                                'players',
                                `Players · ${state?.playerCount ?? 0}${state?.heldCount ? ` (${state.heldCount} held)` : ''}`
                            ],
                            [
                                'questions',
                                'Questions'
                            ],
                            [
                                'buzzer',
                                `Buzzer round · ${state?.buzzerEnabled ? 'on' : 'off'}`
                            ]
                        ].map(([tabKey, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: `host-tab ${activeTab === tabKey ? 'active' : ''}`,
                                role: "tab",
                                "aria-selected": activeTab === tabKey,
                                type: "button",
                                onClick: ()=>setActiveTab(tabKey),
                                children: label
                            }, tabKey, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 757,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 743,
                        columnNumber: 9
                    }, this),
                    activeTab === 'live' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            phase === 'ready' || phase === 'grid_open' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card panel-section",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "panel-title",
                                        children: "Before you open the grid"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 774,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "setting-row first",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "setting-main",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "switch-btn",
                                                    type: "button",
                                                    role: "switch",
                                                    "aria-checked": Boolean(state?.buzzerEnabled),
                                                    "aria-label": "Toggle buzzer bonus round",
                                                    onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/config', {
                                                                buzzerEnabled: !state?.buzzerEnabled
                                                            })),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "switch-thumb"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 790,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "setting-label",
                                                            children: state?.buzzerEnabled ? 'Buzzer round on' : 'Buzzer round off'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 793,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "setting-sub",
                                                            children: state?.buzzerEnabled ? `Top 5 play ${bz?.totalPrompts ?? 4} quick-fire questions after the race.` : 'Off. The race goes straight to the podium.'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 796,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 792,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 777,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 776,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "setting-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "setting-main",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "setting-count",
                                                        children: state?.totalQuestions ?? 25
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 807,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "setting-label",
                                                                children: "Race questions"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 809,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "setting-sub",
                                                                children: state ? state.lapsConfig.map((l, idx)=>`Lap ${idx + 1} (${l.name}): ${l.count} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lapKindLabel"])(l.kind).toLowerCase()}`).join(' · ') : 'Lap 1: 10 text · Lap 2: 10 picture · Lap 3: 5 order'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 810,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 808,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 806,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-secondary",
                                                type: "button",
                                                disabled: lockedLaps,
                                                onClick: ()=>setActiveTab('questions'),
                                                children: "Edit"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 822,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 805,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 773,
                                columnNumber: 15
                            }, this) : phase === 'buzzer' ? renderBuzzerJudgeDesk() : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card panel-section",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "panel-title",
                                                children: phase === 'finished' || phase === 'podium' ? 'Results' : 'Live top 10'
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 837,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono",
                                                style: {
                                                    fontSize: 12,
                                                    color: 'var(--text-secondary)'
                                                },
                                                children: [
                                                    state?.playerCount ?? 0,
                                                    " racers · ",
                                                    state?.finishedCount ?? 0,
                                                    " finished"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 840,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 836,
                                        columnNumber: 17
                                    }, this),
                                    !state || state.standings.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "phase-desc",
                                        children: "No racers joined this heat."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 845,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: state.standings.slice(0, 10).map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    padding: '7px 0',
                                                    borderBottom: '1px solid var(--border-hairline)'
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 10
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mono",
                                                                style: {
                                                                    width: 28,
                                                                    color: 'var(--text-muted)'
                                                                },
                                                                children: [
                                                                    "P",
                                                                    s.pos
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 860,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `driver-code ${s.pos === 1 ? 'p1' : s.inPit ? 'pit' : s.finished ? 'finished' : ''}`,
                                                                children: s.held ? '•••' : s.code
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 863,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    fontWeight: 500
                                                                },
                                                                children: s.held ? 'Name being checked' : s.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 870,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 859,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mono",
                                                        style: {
                                                            fontSize: 12
                                                        },
                                                        children: s.dnf ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                color: 'var(--text-muted)'
                                                            },
                                                            children: "DNF"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 876,
                                                            columnNumber: 29
                                                        }, this) : s.inPit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "pit-badge",
                                                            children: [
                                                                "PIT ",
                                                                (s.pitRemainingMs / 1000).toFixed(1),
                                                                "s"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 878,
                                                            columnNumber: 29
                                                        }, this) : s.finished ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                color: '#81c995'
                                                            },
                                                            children: [
                                                                "FIN ",
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDurationMs"])(s.finishTimeMs)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 880,
                                                            columnNumber: 29
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            style: {
                                                                color: 'var(--text-secondary)'
                                                            },
                                                            children: [
                                                                s.currentIndex,
                                                                "/",
                                                                s.totalQuestions,
                                                                " · L",
                                                                s.lap
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 882,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 874,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, s.id, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 849,
                                                columnNumber: 23
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 847,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 835,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card panel-section",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: 8
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "panel-title",
                                                children: "Message on the big screen and phones"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 896,
                                                columnNumber: 17
                                            }, this),
                                            state?.broadcastMessage?.text ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-secondary",
                                                type: "button",
                                                onClick: ()=>{
                                                    setMsgInput('');
                                                    runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/message', {
                                                            text: ''
                                                        }));
                                                },
                                                children: "Clear"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 898,
                                                columnNumber: 19
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 895,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "chip-row",
                                        children: PRESET_MESSAGES.map((chipText)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "msg-chip",
                                                type: "button",
                                                onClick: ()=>{
                                                    setMsgInput(chipText);
                                                    runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/message', {
                                                            text: chipText
                                                        }));
                                                },
                                                children: chipText
                                            }, chipText, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 912,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 910,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        className: "msg-form",
                                        onSubmit: (e)=>{
                                            e.preventDefault();
                                            runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/message', {
                                                    text: msgInput
                                                }));
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                className: "text-input",
                                                type: "text",
                                                maxLength: 72,
                                                value: msgInput,
                                                onChange: (e)=>setMsgInput(e.target.value),
                                                placeholder: "Or type your own (72 characters)",
                                                "aria-label": "Broadcast message"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 932,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-send",
                                                type: "submit",
                                                children: "Send"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 941,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 925,
                                        columnNumber: 15
                                    }, this),
                                    state?.broadcastMessage?.text ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "broadcast-banner",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "broadcast-tag",
                                                children: "On air"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 947,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: state.broadcastMessage.text
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 948,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 946,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 894,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 771,
                        columnNumber: 11
                    }, this) : null,
                    activeTab === 'players' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card panel-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "panel-title",
                                        children: "Racers on the grid"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 958,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mono",
                                        style: {
                                            fontSize: 12,
                                            color: 'var(--text-muted)'
                                        },
                                        children: [
                                            state?.playerCount ?? 0,
                                            " / 150 joined"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 959,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 957,
                                columnNumber: 13
                            }, this),
                            !state || state.standings.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "phase-desc",
                                style: {
                                    padding: '10px 0'
                                },
                                children: "No racers on the grid yet. Open the grid so players can scan the QR code and join."
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 964,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    heldPlayers.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "held-player-card",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 10,
                                                        minWidth: 0,
                                                        flex: 1
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "driver-code pit",
                                                            children: s.code
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 972,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                minWidth: 0
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    style: {
                                                                        fontWeight: 600
                                                                    },
                                                                    children: s.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 974,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    style: {
                                                                        fontSize: 12,
                                                                        color: 'var(--text-muted)'
                                                                    },
                                                                    children: "Hidden on the big screen as ••• until you approve or rename"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 975,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 973,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 971,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: 'flex',
                                                        gap: 6,
                                                        flexWrap: 'wrap'
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "btn-secondary go-text",
                                                            type: "button",
                                                            onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/moderate-player', {
                                                                        playerId: s.id,
                                                                        action: 'approve'
                                                                    })),
                                                            children: "OK"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 981,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "btn-secondary",
                                                            type: "button",
                                                            onClick: ()=>{
                                                                setRenamingId(s.id);
                                                                setRenameValue(s.name);
                                                            },
                                                            children: "Rename"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 995,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "btn-secondary danger-text",
                                                            type: "button",
                                                            onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/moderate-player', {
                                                                        playerId: s.id,
                                                                        action: 'remove'
                                                                    })),
                                                            children: "Remove"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 1005,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 980,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, s.id, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 970,
                                            columnNumber: 19
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "table-wrap",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                            className: "f3-table",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                children: "Pos"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 1027,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                children: "Code"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 1028,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                children: "Name"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 1029,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                children: "Progress"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 1030,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                children: "Status"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 1031,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                children: "Best split"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 1032,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {}, void 0, false, {
                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                lineNumber: 1033,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1026,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 1025,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                    children: okPlayers.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "mono",
                                                                    children: [
                                                                        "P",
                                                                        s.pos
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 1039,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: `driver-code ${s.pos === 1 ? 'p1' : ''}`,
                                                                        children: s.code
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/host/page.tsx",
                                                                        lineNumber: 1041,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 1040,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    children: renamingId === s.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                                        style: {
                                                                            display: 'flex',
                                                                            gap: 6
                                                                        },
                                                                        onSubmit: (e)=>{
                                                                            e.preventDefault();
                                                                            runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/moderate-player', {
                                                                                    playerId: s.id,
                                                                                    action: 'rename',
                                                                                    name: renameValue
                                                                                })).then(()=>setRenamingId(null));
                                                                        },
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                className: "text-input",
                                                                                style: {
                                                                                    padding: '4px 8px',
                                                                                    width: 130
                                                                                },
                                                                                value: renameValue,
                                                                                maxLength: 18,
                                                                                onChange: (e)=>setRenameValue(e.target.value)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                                lineNumber: 1058,
                                                                                columnNumber: 33
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                className: "btn-secondary go-text",
                                                                                type: "submit",
                                                                                children: "Save"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                                lineNumber: 1065,
                                                                                columnNumber: 33
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                className: "btn-secondary",
                                                                                type: "button",
                                                                                onClick: ()=>setRenamingId(null),
                                                                                children: "Cancel"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                                lineNumber: 1068,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/host/page.tsx",
                                                                        lineNumber: 1045,
                                                                        columnNumber: 31
                                                                    }, this) : s.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 1043,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "mono",
                                                                    children: s.finished ? 'Done' : s.dnf ? `DNF (${s.currentIndex}/${s.totalQuestions})` : `${s.currentIndex}/${s.totalQuestions} (L${s.lap})`
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 1080,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    children: s.inPit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "pit-badge",
                                                                        children: [
                                                                            "PIT ",
                                                                            (s.pitRemainingMs / 1000).toFixed(1),
                                                                            "s"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/host/page.tsx",
                                                                        lineNumber: 1089,
                                                                        columnNumber: 31
                                                                    }, this) : s.finished ? 'Finished' : s.dnf ? 'DNF' : phase === 'racing' ? 'On track' : 'On grid'
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 1087,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "mono",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatDurationMs"])(s.bestSplitMs)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 1100,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    style: {
                                                                        textAlign: 'right'
                                                                    },
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            display: 'inline-flex',
                                                                            gap: 6
                                                                        },
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                className: "btn-secondary",
                                                                                type: "button",
                                                                                onClick: ()=>{
                                                                                    setRenamingId(s.id);
                                                                                    setRenameValue(s.name);
                                                                                },
                                                                                children: "Rename"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                                lineNumber: 1103,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                className: "btn-secondary danger-text",
                                                                                type: "button",
                                                                                onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/moderate-player', {
                                                                                            playerId: s.id,
                                                                                            action: 'remove'
                                                                                        })),
                                                                                children: "Remove"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/host/page.tsx",
                                                                                lineNumber: 1113,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/host/page.tsx",
                                                                        lineNumber: 1102,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/host/page.tsx",
                                                                    lineNumber: 1101,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, s.id, true, {
                                                            fileName: "[project]/src/app/host/page.tsx",
                                                            lineNumber: 1038,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 1036,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 1024,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1023,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 968,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 956,
                        columnNumber: 11
                    }, this) : null,
                    activeTab === 'questions' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card panel-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: 10,
                                    flexWrap: 'wrap'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "panel-title",
                                                children: [
                                                    "Lap format & questions (",
                                                    state?.totalQuestions ?? 25,
                                                    " total)"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1151,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "setting-sub",
                                                children: lockedLaps ? 'Laps are locked while a race is running. Restart after podium to edit.' : 'Default: 10 Text MCQ, 10 Picture, 5 Order-wise (25 questions). Edit up to 8 laps.'
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1154,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1150,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            gap: 8
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-secondary",
                                                type: "button",
                                                disabled: lockedLaps || !draftLaps || draftLaps.length >= 8,
                                                onClick: ()=>draftLaps && setDraftLaps([
                                                        ...draftLaps,
                                                        {
                                                            name: `Lap ${draftLaps.length + 1}`,
                                                            kind: 'tf',
                                                            count: 2
                                                        }
                                                    ]),
                                                children: "+ Add lap"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1161,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-send",
                                                type: "button",
                                                disabled: lockedLaps || !draftLaps,
                                                onClick: ()=>draftLaps && runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/config', {
                                                            lapsConfig: draftLaps
                                                        })),
                                                children: "Apply laps"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1172,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1160,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 1141,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: (draftLaps || []).map((lap, idx)=>{
                                    const maxForKind = availableCounts[lap.kind] || 10;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lap-row-extended",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono",
                                                style: {
                                                    fontSize: 12,
                                                    color: 'var(--text-secondary)'
                                                },
                                                children: [
                                                    "LAP ",
                                                    idx + 1
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1190,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                className: "text-input",
                                                type: "text",
                                                maxLength: 24,
                                                disabled: lockedLaps,
                                                value: lap.name || '',
                                                placeholder: `Lap ${idx + 1} name`,
                                                "aria-label": `Name of lap ${idx + 1}`,
                                                onChange: (e)=>{
                                                    const next = [
                                                        ...draftLaps || []
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        name: e.target.value
                                                    };
                                                    setDraftLaps(next);
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1193,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "select-input",
                                                value: lap.kind,
                                                disabled: lockedLaps,
                                                onChange: (e)=>{
                                                    const next = [
                                                        ...draftLaps || []
                                                    ];
                                                    const newKind = e.target.value;
                                                    const maxN = availableCounts[newKind] || 10;
                                                    next[idx] = {
                                                        ...next[idx],
                                                        kind: newKind,
                                                        count: Math.min(next[idx].count, maxN)
                                                    };
                                                    setDraftLaps(next);
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "words",
                                                        children: [
                                                            "Text (MCQ · ",
                                                            availableCounts.words,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1223,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "picture",
                                                        children: [
                                                            "Picture (",
                                                            availableCounts.picture,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1224,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "order",
                                                        children: [
                                                            "Put in order (",
                                                            availableCounts.order,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1225,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "tf",
                                                        children: [
                                                            "True or False (",
                                                            availableCounts.tf,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1226,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1207,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                className: "text-input mono",
                                                type: "number",
                                                min: 1,
                                                max: maxForKind,
                                                disabled: lockedLaps,
                                                value: lap.count,
                                                "aria-label": `Questions in lap ${idx + 1}`,
                                                onChange: (e)=>{
                                                    const next = [
                                                        ...draftLaps || []
                                                    ];
                                                    next[idx] = {
                                                        ...next[idx],
                                                        count: Math.max(1, Math.min(maxForKind, Number(e.target.value) || 1))
                                                    };
                                                    setDraftLaps(next);
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1228,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-secondary",
                                                type: "button",
                                                disabled: lockedLaps || (draftLaps?.length ?? 0) <= 1,
                                                onClick: ()=>{
                                                    if (!draftLaps || draftLaps.length <= 1) return;
                                                    setDraftLaps(draftLaps.filter((_, i)=>i !== idx));
                                                },
                                                children: "Remove"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1245,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, idx, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1189,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 1185,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    borderTop: '1px solid var(--border-hairline)',
                                    paddingTop: 12
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "panel-title",
                                        style: {
                                            marginBottom: 8
                                        },
                                        children: [
                                            "Active race deck (",
                                            state?.deckPreview?.length ?? 0,
                                            " questions)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1262,
                                        columnNumber: 15
                                    }, this),
                                    (state?.deckPreview || []).map((q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "deck-item",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mono",
                                                    style: {
                                                        color: 'var(--text-muted)',
                                                        minWidth: 62
                                                    },
                                                    children: [
                                                        "L",
                                                        q.lap,
                                                        " · Q",
                                                        q.index
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 1267,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mono",
                                                    style: {
                                                        color: 'var(--accent-blue)',
                                                        minWidth: 66,
                                                        fontSize: 11,
                                                        textTransform: 'uppercase'
                                                    },
                                                    children: q.type
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 1270,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: q.prompt
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 1281,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, q.instanceId, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 1266,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 1261,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 1140,
                        columnNumber: 11
                    }, this) : null,
                    activeTab === 'buzzer' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card panel-section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "panel-title",
                                children: "Top-5 Buzzer Final"
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 1290,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "phase-desc",
                                children: "When enabled, the top 5 racers advance from the chequered flag to a live buzzer showdown. First to buzz answers out loud, and you award the points."
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 1291,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "setting-row first",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "setting-main",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "switch-btn",
                                            type: "button",
                                            role: "switch",
                                            disabled: phase === 'buzzer' || phase === 'podium',
                                            "aria-checked": Boolean(state?.buzzerEnabled),
                                            "aria-label": "Enable buzzer bonus round",
                                            onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/config', {
                                                        buzzerEnabled: !state?.buzzerEnabled
                                                    })),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "switch-thumb"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1310,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 1297,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "setting-label",
                                                    children: state?.buzzerEnabled ? 'Buzzer round is ON' : 'Buzzer round is OFF'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 1313,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "setting-sub",
                                                    children: "Toggle anytime before the buzzer final starts."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/host/page.tsx",
                                                    lineNumber: 1316,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/host/page.tsx",
                                            lineNumber: 1312,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/host/page.tsx",
                                    lineNumber: 1296,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 1295,
                                columnNumber: 13
                            }, this),
                            state?.buzzerEnabled && bz ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "buzzer-settings-grid",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "now-label",
                                                children: "Questions"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1324,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 8
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "btn-secondary",
                                                        type: "button",
                                                        disabled: bz.totalPrompts <= (phase === 'buzzer' ? bz.promptIndex + 1 : 1),
                                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/config', {
                                                                    buzzerPromptCount: bz.totalPrompts - 1
                                                                })),
                                                        children: "-"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1326,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        className: "mono",
                                                        style: {
                                                            minWidth: 24,
                                                            textAlign: 'center'
                                                        },
                                                        children: bz.totalPrompts
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1340,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "btn-secondary",
                                                        type: "button",
                                                        disabled: bz.totalPrompts >= bz.maxPrompts,
                                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/config', {
                                                                    buzzerPromptCount: bz.totalPrompts + 1
                                                                })),
                                                        children: "+"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1343,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mono",
                                                        style: {
                                                            fontSize: 12,
                                                            color: 'var(--text-muted)'
                                                        },
                                                        children: [
                                                            "of ",
                                                            bz.maxPrompts
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1357,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1325,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1323,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "now-label",
                                                children: "Right answer"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1364,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    gap: 6
                                                },
                                                children: [
                                                    5,
                                                    10,
                                                    15,
                                                    20
                                                ].map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: `btn-secondary ${bz.pts === v ? 'active-seg' : ''}`,
                                                        type: "button",
                                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/config', {
                                                                    buzzerPts: v
                                                                })),
                                                        children: [
                                                            "+",
                                                            v
                                                        ]
                                                    }, v, true, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1367,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1365,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1363,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "now-label",
                                                children: "Wrong answer"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1382,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    gap: 6
                                                },
                                                children: [
                                                    0,
                                                    5,
                                                    10
                                                ].map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: `btn-secondary ${bz.wrongPenalty === v ? 'active-seg' : ''}`,
                                                        type: "button",
                                                        onClick: ()=>runAction(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useF3State$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["postJson"])('/api/host/config', {
                                                                    buzzerWrongPenalty: v
                                                                })),
                                                        children: v === 0 ? '0' : `-${v}`
                                                    }, v, false, {
                                                        fileName: "[project]/src/app/host/page.tsx",
                                                        lineNumber: 1385,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/host/page.tsx",
                                                lineNumber: 1383,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/host/page.tsx",
                                        lineNumber: 1381,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/host/page.tsx",
                                lineNumber: 1322,
                                columnNumber: 15
                            }, this) : null,
                            phase === 'buzzer' ? renderBuzzerJudgeDesk() : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/host/page.tsx",
                        lineNumber: 1289,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/host/page.tsx",
                lineNumber: 565,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/host/page.tsx",
        lineNumber: 555,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/F3Header.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "F3Header",
    ()=>F3Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-ssr] (ecmascript)");
;
;
function F3Header({ subtitle, phase = 'ready', statusTextOverride, clockSeconds = 0, clockLabelOverride, clockTextOverride, showClock = false, driverCode, compact = false, rightSlot }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: `f3-header ${compact ? 'compact' : ''}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "f3-brand",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "f3-brand-gdg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "26",
                                        height: "16",
                                        viewBox: "0 0 26 16",
                                        fill: "none",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M9.5 2L3 8L9.5 14",
                                                stroke: "#EA4335",
                                                strokeWidth: "2.6",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/F3Header.tsx",
                                                lineNumber: 36,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M9.5 14L6.2 10.9",
                                                stroke: "#FBBC04",
                                                strokeWidth: "2.6",
                                                strokeLinecap: "round"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/F3Header.tsx",
                                                lineNumber: 43,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M16.5 2L23 8L16.5 14",
                                                stroke: "#4285F4",
                                                strokeWidth: "2.6",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/F3Header.tsx",
                                                lineNumber: 49,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M16.5 14L19.8 10.9",
                                                stroke: "#34A853",
                                                strokeWidth: "2.6",
                                                strokeLinecap: "round"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/F3Header.tsx",
                                                lineNumber: 56,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 35,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "f3-brand-text",
                                        children: "GDG Noida"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/F3Header.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "f3-divider"
                            }, void 0, false, {
                                fileName: "[project]/src/components/F3Header.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "f3-wordmark",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "34",
                                        height: "16",
                                        viewBox: "0 0 38 18",
                                        fill: "none",
                                        "aria-label": "F3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M4 2H17L15.6 5.4H7.6L6.6 7.8H13.8L12.5 11H5.3L3.5 16H0L4 2Z",
                                                fill: "#EA4335"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/F3Header.tsx",
                                                lineNumber: 68,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M19.2 2H34.5L33.1 5.2H25.8L29.6 7.6C31.9 8.6 32.8 10.3 32 12.6C31.1 15 28.6 16.4 24.9 16.4C21.8 16.4 19.6 15.3 18.6 13.7L21.6 11.4C22.4 12.6 23.7 13.1 25.4 13.1C27.2 13.1 28.3 12.4 28.6 11.4C28.9 10.4 28.1 9.8 26.2 9.8H23.1L24.2 6.9L28.5 5.2H18.1L19.2 2Z",
                                                fill: "#EA4335"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/F3Header.tsx",
                                                lineNumber: 69,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 67,
                                        columnNumber: 13
                                    }, this),
                                    subtitle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "f3-subtitle",
                                        children: subtitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 74,
                                        columnNumber: 25
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/F3Header.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/F3Header.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    rightSlot ? rightSlot : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "f3-header-right",
                        children: [
                            driverCode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "driver-code",
                                children: driverCode
                            }, void 0, false, {
                                fileName: "[project]/src/components/F3Header.tsx",
                                lineNumber: 82,
                                columnNumber: 27
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "status-pill",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `status-dot ${phase}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 84,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: statusTextOverride || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["phaseLabel"])(phase)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 85,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/F3Header.tsx",
                                lineNumber: 83,
                                columnNumber: 13
                            }, this),
                            showClock ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "clock-readout",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "clock-label",
                                        children: clockLabelOverride || 'Race clock'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 89,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "clock-value",
                                        children: clockTextOverride !== undefined ? clockTextOverride : clockSeconds.toFixed(1)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/F3Header.tsx",
                                        lineNumber: 90,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/F3Header.tsx",
                                lineNumber: 88,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/F3Header.tsx",
                        lineNumber: 81,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/F3Header.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "f3-spectrum-rule"
            }, void 0, false, {
                fileName: "[project]/src/components/F3Header.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/F3Header.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
}),"[project]/src/hooks/useF3State.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "postJson",
    ()=>postJson,
    "useF3State",
    ()=>useF3State
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
async function postJson(url, body = {}) {
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
}
function useF3State(role, playerId) {
    const [state, setStateRaw] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Always holds the CURRENT player id, so in-flight requests can tell if it changed.
    const playerIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(playerId ?? null);
    playerIdRef.current = playerId ?? null;
    const inFlightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const dirtyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false); // a refresh was requested while one was running
    const seqRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0); // sequence number of the latest request started
    const appliedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0); // sequence number of the newest state we have applied
    const refresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        if (inFlightRef.current) {
            dirtyRef.current = true; // run once more when the current request finishes
            return;
        }
        inFlightRef.current = true;
        try {
            do {
                dirtyRef.current = false;
                const pid = playerIdRef.current;
                const seq = ++seqRef.current;
                try {
                    const qs = new URLSearchParams({
                        role
                    });
                    if (pid) qs.set('playerId', pid);
                    const res = await fetch(`/api/state?${qs.toString()}`, {
                        cache: 'no-store'
                    });
                    if (res.ok) {
                        const data = await res.json();
                        // Drop the response if a newer state was applied meanwhile (e.g. from a
                        // join/answer response) or if the player id changed while it was in flight.
                        if (seq > appliedRef.current && playerIdRef.current === pid) {
                            appliedRef.current = seq;
                            setStateRaw(data);
                        } else {
                            dirtyRef.current = true; // fetch again with the up-to-date id
                        }
                    }
                } catch  {
                // Ignore transient network errors; the next poll recovers
                }
            }while (dirtyRef.current)
        } finally{
            inFlightRef.current = false;
        }
    }, [
        role
    ]);
    // Use this for state returned by POST responses (join, answer, buzzer).
    // It marks everything requested so far as stale, so an older poll can't overwrite it.
    const setState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((next)=>{
        appliedRef.current = seqRef.current;
        setStateRaw(next);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refresh();
        const timer = setInterval(()=>{
            refresh();
        }, 1000);
        let es = null;
        if (typeof EventSource !== 'undefined') {
            es = new EventSource('/api/events');
            es.addEventListener('tick', ()=>{
                refresh();
            });
        }
        return ()=>{
            clearInterval(timer);
            if (es) es.close();
        };
    }, [
        refresh,
        playerId
    ]); // playerId here = refetch immediately when it changes
    return {
        state,
        setState,
        refresh
    };
}
}),"[project]/src/lib/format.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatDurationMs",
    ()=>formatDurationMs,
    "lapKindLabel",
    ()=>lapKindLabel,
    "phaseLabel",
    ()=>phaseLabel
]);
function phaseLabel(phase) {
    const map = {
        ready: 'Ready',
        grid_open: 'Grid Open',
        lights: '5 Red Lights',
        racing: 'Live Race',
        paused: 'Safety Car',
        stopped: 'Red Flag',
        finished: 'Chequered Flag',
        buzzer: 'Buzzer Final',
        podium: 'Podium'
    };
    return map[phase] || 'Ready';
}
function lapKindLabel(kind) {
    const map = {
        words: 'Text',
        picture: 'Picture',
        order: 'Order',
        tf: 'True or False'
    };
    return map[kind] || kind;
}
function formatDurationMs(ms) {
    if (ms === null || ms === undefined) return '—';
    return `${(ms / 1000).toFixed(2)}s`;
}
})];})()

//# sourceMappingURL=src_0qv9lu7skgiov._.js.map