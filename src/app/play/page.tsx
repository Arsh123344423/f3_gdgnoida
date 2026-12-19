'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { F3Header } from '@/components/F3Header';
import { LightsGantry } from '@/components/LightsGantry';
import { useRaceLights } from '@/hooks/useRaceLights';
import { postJson, useF3State } from '@/hooks/useF3State';
import { formatDurationMs, lapKindLabel } from '@/lib/format';
import type {
  LapCompletion,
  PlayerQuestionFeedback,
  PublicState,
  SanitizedQuestion
} from '@/lib/types';

interface JoinResponse {
  playerId: string;
  state: PublicState;
}

interface AnswerResponse {
  correct: boolean;
  pitUntil?: number;
  questionFeedback: PlayerQuestionFeedback | null;
  state: PublicState;
}

const PIT_MS = 3000;
const ORD = ['1st', '2nd', '3rd', '4th', '5th'];

function PlayClient() {
  const searchParams = useSearchParams();
  const slot = searchParams.get('slot') || 'default';
  const storageKey = `f3_player_id_${slot}`;

  const [playerId, setPlayerId] = useState<string | null>(null);
  const [hydratedStorage, setHydratedStorage] = useState(false);
  const [questionDeck, setQuestionDeck] = useState<SanitizedQuestion[]>([]);
  const [questionFeedback, setQuestionFeedback] = useState<PlayerQuestionFeedback | null>(null);
  const [deckError, setDeckError] = useState('');
  const [deckLoading, setDeckLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) setPlayerId(saved);
    } catch {
      // Ignore storage restrictions
    } finally {
      setHydratedStorage(true);
    }
  }, [storageKey]);

  const { state, setState, refresh } = useF3State('player', hydratedStorage ? playerId : null);
  const lightsLit = useRaceLights(state);

  const loadQuestionDeck = useCallback(async (id: string) => {
    setDeckLoading(true);
    setDeckError('');
    try {
      const response = await fetch(`/api/player/deck?playerId=${encodeURIComponent(id)}`, {
        cache: 'no-store'
      });
      const data = (await response.json()) as {
        questions?: SanitizedQuestion[];
        questionFeedback?: PlayerQuestionFeedback | null;
        error?: string;
      };
      if (!response.ok) throw new Error(data.error || 'Unable to load race questions.');
      if (!Array.isArray(data.questions)) throw new Error('The race question list is invalid.');
      setQuestionDeck(data.questions);
      setQuestionFeedback(data.questionFeedback || null);
    } catch (error) {
      setDeckError(error instanceof Error ? error.message : 'Unable to load race questions.');
    } finally {
      setDeckLoading(false);
    }
  }, []);

  useEffect(() => {
    if (hydratedStorage && playerId) {
      void loadQuestionDeck(playerId);
    } else {
      setQuestionDeck([]);
      setQuestionFeedback(null);
      setDeckError('');
    }
  }, [hydratedStorage, playerId, loadQuestionDeck]);

  const [nameInput, setNameInput] = useState('');
  const [joinError, setJoinError] = useState('');
  const [answerError, setAnswerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [pitEndMs, setPitEndMs] = useState(0);
  const [pitRemainingMs, setPitRemainingMs] = useState(0);

  const [orderDraft, setOrderDraft] = useState<(number | null)[]>([]);
  const [lastOrderKey, setLastOrderKey] = useState('');

  const [lapOverlay, setLapOverlay] = useState<LapCompletion | null>(null);
  const prevCompletedLapsRef = useRef(0);
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Clear stale playerId if server reset for a new race
  const stateAtIdRef = useRef<PublicState | null>(null);
  useEffect(() => {
    stateAtIdRef.current = state;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerId]);

  useEffect(() => {
    if (state && playerId && !state.me && state !== stateAtIdRef.current) {
      setPlayerId(null);
      setPitEndMs(0);
      setLapOverlay(null);
      prevCompletedLapsRef.current = 0;
      try { sessionStorage.removeItem(storageKey); } catch {}
    }
  }, [state, playerId, storageKey]);
  // Show brief Lap Complete overlay when completing a non-final lap
  useEffect(() => {
    const me = state?.me;
    if (!me) return;
    const count = me.completedLaps?.length ?? 0;
    if (count > prevCompletedLapsRef.current) {
      prevCompletedLapsRef.current = count;
      if (!me.finished && count > 0) {
        const latest = me.completedLaps[count - 1];
        setLapOverlay(latest);
        const t = setTimeout(() => setLapOverlay(null), 1900);
        return () => clearTimeout(t);
      }
    }
  }, [state?.me]);

  // Sync pit countdown from server state
  useEffect(() => {
    if (state?.phase === 'paused' || state?.phase === 'stopped') {
      setPitEndMs(0);
      return;
    }
    if (state?.me?.inPit && state.me.pitRemainingMs > 0) {
      const target = Date.now() + state.me.pitRemainingMs;
      setPitEndMs((prev) => (Math.abs(prev - target) > 350 ? target : prev));
    }
  }, [state?.phase, state?.me?.inPit, state?.me?.pitRemainingMs]);

  useEffect(() => {
    if (!pitEndMs) return;
    const tick = () => {
      const rem = Math.max(0, pitEndMs - Date.now());
      setPitRemainingMs(rem);
      if (rem <= 0) {
        setPitEndMs(0);
        refresh();
      }
    };
    tick();
    const id = setInterval(tick, 80);
    return () => clearInterval(id);
  }, [pitEndMs, refresh]);

  // Smooth countdown tick during buzzer 'count'
  useEffect(() => {
    if (state?.phase !== 'buzzer' || state?.buzzer?.step !== 'count') return;
    const id = setInterval(() => setNowMs(Date.now()), 100);
    return () => clearInterval(id);
  }, [state?.phase, state?.buzzer?.step]);

  const cachedQuestion = state?.me ? questionDeck[state.me.currentIndex] || null : null;
  const activeQuestion: SanitizedQuestion | null = cachedQuestion
    ? {
        ...cachedQuestion,
        eliminatedOptions:
          questionFeedback?.instanceId === cachedQuestion.instanceId
            ? questionFeedback.eliminatedOptions
            : [],
        lockedHints:
          questionFeedback?.instanceId === cachedQuestion.instanceId
            ? questionFeedback.lockedHints
            : []
      }
    : null;

  const orderKey = activeQuestion
    ? `${activeQuestion.instanceId}-${(activeQuestion.lockedHints || []).length}`
    : '';

  useEffect(() => {
    if (!activeQuestion || activeQuestion.type !== 'order' || !activeQuestion.shuffledItems) {
      return;
    }
    if (orderKey !== lastOrderKey) {
      setLastOrderKey(orderKey);
      const next = new Array<number | null>(activeQuestion.shuffledItems.length).fill(null);
      (activeQuestion.lockedHints || []).forEach((h) => {
        next[h.slotIndex] = h.displayIndex;
      });
      setOrderDraft(next);
    }
  }, [activeQuestion, orderKey, lastOrderKey]);

  const phase = state?.phase || 'ready';
  const me = state?.me;
  const inPitNow = phase === 'racing' && Boolean(me?.inPit || pitEndMs > Date.now());

  const uniqueLapKinds = useMemo(() => {
    if (!state) return ['text', 'picture', 'order'];
    return [...new Set(state.lapsConfig.map((l) => lapKindLabel(l.kind).toLowerCase()))];
  }, [state]);

  // Segmented question bar grouped by laps
  const questionSegments = useMemo(() => {
    if (!state) return [];
    const segs: { lap: number; gap: boolean }[] = [];
    state.lapsConfig.forEach((lap, lIdx) => {
      for (let q = 0; q < lap.count; q++) {
        segs.push({ lap: lIdx + 1, gap: lIdx > 0 && q === 0 });
      }
    });
    return segs;
  }, [state]);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    setJoinError('');
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setJoinError('Enter your name to join.');
      return;
    }
    try {
      const res = await postJson<JoinResponse>('/api/join', { name: trimmed });
      setPlayerId(res.playerId);
      setQuestionDeck([]);
      setQuestionFeedback(null);
      try {
        sessionStorage.setItem(storageKey, res.playerId);
      } catch {
        // Ignore
      }
      setState(res.state);
    } catch (err) {
      setJoinError(err instanceof Error ? err.message : 'Unable to join');
    }
  }

  async function submitChoice(choiceIdx: number) {
    if (submitting || !playerId) return;
    setSubmitting(true);
    setAnswerError('');
    try {
      const res = await postJson<AnswerResponse>('/api/answer', {
        playerId,
        choice: choiceIdx
      });
      setQuestionFeedback(res.questionFeedback);
      if (!res.correct && res.pitUntil) {
        setPitEndMs(res.pitUntil);
      }
      setState(res.state);
    } catch (err) {
      setAnswerError(err instanceof Error ? err.message : 'Submission error');
    } finally {
      setSubmitting(false);
    }
  }

  async function submitOrder() {
    if (submitting || !playerId || orderDraft.some((v) => v === null)) return;
    setSubmitting(true);
    setAnswerError('');
    try {
      const res = await postJson<AnswerResponse>('/api/answer', {
        playerId,
        order: orderDraft
      });
      setQuestionFeedback(res.questionFeedback);
      if (!res.correct && res.pitUntil) {
        setLastOrderKey('');
        setPitEndMs(res.pitUntil);
      }
      setState(res.state);
    } catch (err) {
      setAnswerError(err instanceof Error ? err.message : 'Submission error');
    } finally {
      setSubmitting(false);
    }
  }

  const canJoin = phase === 'grid_open';
  const totalQ = state?.totalQuestions ?? 25;
  const totalLaps = state?.totalLaps ?? 3;
  const pitFrac = Math.max(0, Math.min(1, pitRemainingMs / PIT_MS));
  const ringCirc = 2 * Math.PI * 84;
  const bz = state?.buzzer;
  const bzStep = bz?.step || 'intro';

  return (
    <div className="phone-root">
      <F3Header compact phase={phase} driverCode={me?.code || null} />

      <main className="phone-shell">
        
        {state?.broadcastMessage?.text ? (
          <div className="broadcast-banner">
            <span className="broadcast-tag">Race control</span>
            <span>{state.broadcastMessage.text}</span>
          </div>
        ) : null}

        {me?.removed ? (
          <section className="card question-card" style={{ textAlign: 'center', padding: '32px 18px', margin: 'auto 0' }}>
            <h2 className="display-italic" style={{ fontSize: 32, margin: 0, color: '#ff8a80' }}>
              REMOVED FROM RACE
            </h2>
            <p className="phone-sub">
              You were removed from this race. Ask the host if this is a mistake.
            </p>
          </section>
        ) : !me ? (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
            <div className="phone-caret">
              {phase === 'ready'
                ? '> The grid opens soon'
                : canJoin
                  ? '> Grid is open — enter your name'
                  : '> The race has started'}
            </div>
            <h1 className="display-italic phone-headline">
              FASTEST
              <br />
              FINGER
              <br />
              <span className="accent-word">FIRST.</span>
            </h1>
            <p className="phone-sub">
              Think fast. Tap faster. {totalQ} Data &amp; AI questions, {totalLaps}{' '}
              {totalLaps === 1 ? 'lap' : 'laps'}, one winner.
            </p>

            {phase === 'ready' || phase === 'grid_open' ? (
              <form className="card join-card" onSubmit={handleJoin}>
                <label className="field-label" htmlFor="player-name-input">
                  Your name on the big screen
                </label>
                <input
                  className="name-input"
                  id="player-name-input"
                  type="text"
                  maxLength={18}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Ananya"
                  autoComplete="name"
                />
                <button className="join-btn" type="submit" disabled={!canJoin}>
                  {phase === 'ready' ? 'GRID OPENS SOON' : 'TAKE THE GRID'}
                </button>
                {joinError ? <div className="error-inline">{joinError}</div> : null}
              </form>
            ) : (
              <div className="card question-card" style={{ textAlign: 'center', padding: '26px 18px' }}>
                <div className="display-italic" style={{ fontSize: 30 }}>
                  THE RACE HAS STARTED
                </div>
                
                {/*<p className="phone-sub">
                  Watch it on the big screen. Scan the QR again for the next race.
                </p>*/}
              </div>
            )}

            <div className="rules-list">
              <div className="rule-item">
                <span className="rule-chip">{totalLaps}</span>
                <span>Laps: {uniqueLapKinds.join(', ')}</span>
              </div>
              <div className="rule-item">
                <span className="rule-chip">3s</span>
                <span>pit stop after a wrong answer</span>
              </div>
              {state?.buzzerEnabled ? (
                <div className="rule-item">
                  <span className="rule-chip">5</span>
                  <span>fastest go to the buzzer final</span>
                </div>
              ) : null}
            </div>
          </section>
        ) : phase === 'grid_open' || phase === 'ready' ? (
          <section className="card question-card" style={{ textAlign: 'center', padding: '28px 18px' }}>
            <div className="phone-caret">&gt; You&apos;re on the grid</div>
            <div className="display-italic" style={{ fontSize: 78, color: 'var(--accent-blue)', lineHeight: 0.95 }}>
              {me.code}
            </div>
            <h2 style={{ margin: '4px 0 0', fontSize: 20 }}>{me.name}</h2>
            <div className="mono" style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Grid P{me.gridPos} · {state?.playerCount ?? 1} racers
            </div>
            {me.held ? (
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: 'rgba(251, 188, 4, 0.12)',
                  border: '1px solid rgba(251, 188, 4, 0.35)',
                  color: 'var(--accent-amber)',
                  fontSize: 13
                }}
              >
                The host is checking your name. The big screen shows ••• for now.
              </div>
            ) : null}
            <p className="phone-sub">
              Eyes on the big screen. Five red lights, then go.
            </p>
          </section>
        ) : phase === 'lights' ? (
          <section
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              margin: 'auto 0',
              textAlign: 'center'
            }}
          >
            <div className="phone-caret">&gt; Fingers ready — wait for lights out</div>
            <LightsGantry lightsLit={lightsLit} size="compact" />
            <div className="display-italic" style={{ fontSize: 34 }}>
              {lightsLit === 5 ? 'HOLD...' : 'ENGINES ON'}
            </div>
            <p className="phone-sub">First question on GO</p>
          </section>
        ) : phase === 'paused' && !me.finished && !me.dnf ? (
          <section className="full-flag-card safety-car">
            <div className="mono" style={{ fontSize: 12, opacity: 0.7 }}>
              RACE CONTROL
            </div>
            <h2 className="display-italic" style={{ fontSize: 44, margin: 0 }}>
              SAFETY CAR
            </h2>
            <p style={{ margin: 0, fontSize: 16 }}>
              Every clock is paused. Nobody loses time.
            </p>
          </section>
        ) : phase === 'stopped' && !me.finished && !me.dnf ? (
          <section className="full-flag-card red-flag">
            <div className="mono" style={{ fontSize: 12, opacity: 0.7 }}>
              RACE CONTROL
            </div>
            <h2 className="display-italic" style={{ fontSize: 44, margin: 0 }}>
              RED FLAG
            </h2>
            <p style={{ margin: 0, fontSize: 16 }}>
              The race is stopped. Stand by.
            </p>
          </section>
        ) : (phase === 'racing' || phase === 'paused' || phase === 'stopped') &&
          !me.finished &&
          !me.dnf ? (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            <div className="card race-hud" style={{ flexDirection: 'column', gap: 8, alignItems: 'stretch' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  {activeQuestion
                    ? `Lap ${activeQuestion.lap} · ${activeQuestion.lapName}`
                    : 'Racing'}
                </span>
                <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Q{me.currentIndex + 1}/{me.totalQuestions}
                </span>
              </div>
              <div className="phone-segs">
                {questionSegments.map((seg, i) => (
                  <i
                    key={i}
                    className={`${i < me.currentIndex ? 'done' : i === me.currentIndex ? 'now' : ''} ${
                      seg.gap ? 'gap' : ''
                    }`}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="display-italic" style={{ fontSize: 26 }}>
                  P{me.pos}{' '}
                  <small style={{ fontSize: 12, fontFamily: 'var(--font-mono)', fontStyle: 'normal', color: 'var(--text-muted)' }}>
                    of {state?.playerCount ?? 1}
                  </small>
                </span>
                <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  {(state?.clockSeconds ?? 0).toFixed(1)}s
                </span>
              </div>
            </div>

            {inPitNow ? (
              <div className="pit-panel">
                <div className="pit-ring-wrap">
                  <svg viewBox="0 0 190 190" width="170" height="170" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                      cx="95"
                      cy="95"
                      r="84"
                      fill="none"
                      stroke="rgba(251, 188, 4, 0.18)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="95"
                      cy="95"
                      r="84"
                      fill="none"
                      stroke="#FBBC04"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={ringCirc}
                      strokeDashoffset={ringCirc * (1 - pitFrac)}
                    />
                  </svg>
                  <div className="pit-timer-ring">{(pitRemainingMs / 1000).toFixed(1)}</div>
                </div>
                <h3 className="display-italic" style={{ fontSize: 34, margin: 0, color: 'var(--accent-amber)' }}>
                  PIT STOP
                </h3>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  3 seconds in the pits. Then the same question
                  {activeQuestion?.type === 'order'
                    ? ', with your right steps kept.'
                    : ', minus the wrong option.'}
                </div>
              </div>
            ) : activeQuestion ? (
              <div className="card question-card">
                <div className="q-type-tag">
                  LAP {activeQuestion.lap} · {lapKindLabel(activeQuestion.lapKind).toUpperCase()}
                </div>
                <h2 className="q-prompt">{activeQuestion.prompt}</h2>

                {activeQuestion.type === 'picture' && activeQuestion.image ? (
                  <div className="diagram-box">
                    <img
                      src={activeQuestion.image}
                      alt={activeQuestion.imageAlt || activeQuestion.prompt}
                    />
                  </div>
                ) : activeQuestion.type === 'picture' && activeQuestion.svg ? (
                  <div
                    className="diagram-box"
                    dangerouslySetInnerHTML={{ __html: activeQuestion.svg }}
                  />
                ) : null}

                {activeQuestion.type === 'tf' && activeQuestion.options ? (
                  <div className="tf-grid">
                    {activeQuestion.options.map((opt, idx) => {
                      const elim = (activeQuestion.eliminatedOptions || []).includes(idx);
                      return (
                        <button
                          key={opt}
                          className="tf-btn"
                          type="button"
                          disabled={elim || submitting}
                          onClick={() => submitChoice(idx)}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                ) : activeQuestion.type === 'order' && activeQuestion.shuffledItems ? (
                  <>
                    <div className="phone-caret">Tap the steps in the right order</div>
                    <div className="order-slots">
                      {orderDraft.map((dispIdx, slotIdx) => {
                        const locked = (activeQuestion.lockedHints || []).some(
                          (h) => h.slotIndex === slotIdx
                        );
                        if (locked && dispIdx !== null) {
                          const item = activeQuestion.shuffledItems![dispIdx];
                          return (
                            <div key={slotIdx} className="order-slot locked">
                              <span className="mono">{slotIdx + 1}.</span>
                              <span>{item?.label} (kept)</span>
                            </div>
                          );
                        }
                        if (dispIdx !== null) {
                          const item = activeQuestion.shuffledItems![dispIdx];
                          return (
                            <button
                              key={slotIdx}
                              type="button"
                              className="order-slot filled"
                              onClick={() => {
                                const next = [...orderDraft];
                                next[slotIdx] = null;
                                setOrderDraft(next);
                              }}
                            >
                              <span className="mono">{slotIdx + 1}.</span>
                              <span style={{ textAlign: 'left', flex: 1 }}>{item?.label}</span>
                              <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                                Undo
                              </span>
                            </button>
                          );
                        }
                        return (
                          <div key={slotIdx} className="order-slot">
                            <span className="mono">{slotIdx + 1}.</span>
                            <span>Tap step below</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="order-pool">
                      {activeQuestion.shuffledItems
                        .filter((item) => !orderDraft.includes(item.displayIndex))
                        .map((item) => (
                          <button
                            key={item.displayIndex}
                            type="button"
                            className="option-btn"
                            onClick={() => {
                              const emptyIdx = orderDraft.findIndex((v) => v === null);
                              if (emptyIdx !== -1) {
                                const next = [...orderDraft];
                                next[emptyIdx] = item.displayIndex;
                                setOrderDraft(next);
                              }
                            }}
                          >
                            <span className="option-key">+</span>
                            <span>{item.label}</span>
                          </button>
                        ))}
                    </div>

                    <button
                      className="join-btn"
                      type="button"
                      disabled={submitting || orderDraft.some((v) => v === null)}
                      onClick={submitOrder}
                      style={{ marginTop: 6 }}
                    >
                      LOCK IN ORDER
                    </button>
                  </>
                ) : activeQuestion.options ? (
                  <div className="options-stack">
                    {activeQuestion.options.map((opt, idx) => {
                      const elim = (activeQuestion.eliminatedOptions || []).includes(idx);
                      const keys = ['A', 'B', 'C', 'D'];
                      return (
                        <button
                          key={idx}
                          className="option-btn"
                          type="button"
                          disabled={elim || submitting}
                          onClick={() => submitChoice(idx)}
                        >
                          <span className="option-key">{keys[idx] || idx + 1}</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {answerError ? <div className="error-inline">{answerError}</div> : null}
              </div>
            ) : (
              <div className="card question-card" role={deckError ? 'alert' : 'status'}>
                {deckError ? (
                  <>
                    <p className="error-inline">{deckError}</p>
                    <button
                      className="btn-secondary"
                      disabled={deckLoading}
                      onClick={() => playerId && void loadQuestionDeck(playerId)}
                      type="button"
                    >
                      {deckLoading ? 'Loading questions...' : 'Retry loading questions'}
                    </button>
                  </>
                ) : (
                  <p className="phone-sub">Loading your next question...</p>
                )}
              </div>
            )}

            {lapOverlay ? (
              <div className="lap-complete-toast">
                <div className="mono" style={{ fontSize: 11, color: 'var(--accent-green)' }}>
                  LAP {lapOverlay.lap} COMPLETE · {formatDurationMs(lapOverlay.durationMs)}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {activeQuestion
                    ? `Next: ${activeQuestion.lapName} (${lapKindLabel(activeQuestion.lapKind).toLowerCase()})`
                    : 'Keep pushing!'}
                </div>
              </div>
            ) : null}
          </section>
        ) : phase === 'buzzer' && state && bz ? (
          <section className="card question-card" style={{ textAlign: 'center', padding: '24px 18px' }}>
            {!me.eligibleForBuzzer ? (
              <>
                <div className="q-type-tag">
                  BUZZER FINAL
                  {bzStep !== 'intro' && bzStep !== 'done'
                    ? ` · QUESTION ${bz.promptIndex + 1} OF ${bz.totalPrompts}`
                    : ''}
                </div>
                <h2 className="display-italic" style={{ fontSize: 34, margin: 0 }}>
                  LOOK AT THE BIG SCREEN
                </h2>
                <div className="spectate-list">
                  {bz.eligibleIds
                    .map((id) => state.standings.find((s) => s.id === id))
                    .filter((s): s is NonNullable<typeof s> => Boolean(s))
                    .sort((a, b) => b.buzzerScore - a.buzzerScore || a.pos - b.pos)
                    .map((f, idx) => (
                      <div key={f.id} className="spectate-row">
                        <span className="mono" style={{ color: 'var(--text-muted)' }}>
                          {idx + 1}
                        </span>
                        <span className="driver-code">{f.held ? '•••' : f.code}</span>
                        <span style={{ flex: 1, textAlign: 'left' }}>
                          {f.held ? 'Hidden' : f.name}
                        </span>
                        <strong className="mono">{f.buzzerScore}</strong>
                      </div>
                    ))}
                </div>
                <p className="phone-sub">
                  You finished the race P{me.pos}. Nice driving.
                </p>
              </>
            ) : bzStep === 'intro' ? (
              <>
                <div className="q-type-tag">BUZZER FINAL</div>
                <h2 className="display-italic" style={{ fontSize: 38, margin: 0 }}>
                  YOU&apos;RE IN THE FINAL!
                </h2>
                <div className="display-italic" style={{ fontSize: 64, color: 'var(--accent-blue)' }}>
                  {me.code}
                </div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Seat {bz.eligibleIds.indexOf(me.id) + 1} of {bz.eligibleIds.length} · race P{me.pos}
                </div>
                <p className="phone-sub">
                  The question shows on the big screen. First to buzz answers out loud.
                </p>
              </>
            ) : bzStep === 'ready' ? (
              <>
                <div className="q-type-tag">
                  BUZZER FINAL · QUESTION {bz.promptIndex + 1} OF {bz.totalPrompts}
                </div>
                <button className="buzzer-giant-btn" type="button" disabled>
                  BUZZ
                </button>
                <div className="display-italic" style={{ fontSize: 28 }}>
                  GET READY
                </div>
                <p className="phone-sub">Eyes on the big screen</p>
              </>
            ) : bzStep === 'count' ? (
              <>
                <div className="q-type-tag">
                  BUZZER FINAL · QUESTION {bz.promptIndex + 1} OF {bz.totalPrompts}
                </div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  Buzzer opens in
                </div>
                <div className="display-italic" style={{ fontSize: 120, lineHeight: 0.9 }}>
                  {Math.max(
                    1,
                    Math.ceil(
                      Math.max(
                        0,
                        bz.countdownRemainingMs - Math.max(0, nowMs - (state.serverTime || nowMs))
                      ) / 1000
                    )
                  )}
                </div>
              </>
            ) : me.buzzerStatus === 'out' && ['open', 'locked'].includes(bzStep) ? (
              <>
                <div className="q-type-tag">
                  BUZZER FINAL · QUESTION {bz.promptIndex + 1} OF {bz.totalPrompts}
                </div>
                <h2 className="display-italic" style={{ fontSize: 40, color: 'var(--text-muted)' }}>
                  LOCKED OUT
                </h2>
                <p className="phone-sub">Not this one. Wait for the next question.</p>
              </>
            ) : (bzStep === 'open' || (bzStep === 'locked' && me.buzzerStatus === 'idle')) ? (
              <>
                <div className="q-type-tag">
                  BUZZER FINAL · QUESTION {bz.promptIndex + 1} OF {bz.totalPrompts}
                </div>
                <button
                  className="buzzer-giant-btn"
                  type="button"
                  onClick={async () => {
                    try {
                      const res = await postJson<{ state: PublicState }>('/api/buzzer/press', {
                        playerId
                      });
                      setState(res.state);
                    } catch {
                      refresh();
                    }
                  }}
                >
                  BUZZ
                </button>
                <div className="display-italic" style={{ fontSize: 26 }}>
                  {bzStep === 'open' ? 'TAP NOW!' : 'TAP TO GET IN LINE'}
                </div>
              </>
            ) : bzStep === 'locked' && me.buzzerStatus === 'answer' ? (
              <>
                <div className="q-type-tag">
                  BUZZER FINAL · QUESTION {bz.promptIndex + 1} OF {bz.totalPrompts}
                </div>
                <button className="buzzer-giant-btn won" type="button" disabled>
                  {me.code}
                </button>
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  {bz.buzzes[0]?.id === me.id ? 'You buzzed first' : 'Your turn'} ·{' '}
                  {formatDurationMs(bz.buzzTimeMs)}
                </div>
                <h2 className="display-italic" style={{ fontSize: 32, margin: 0 }}>
                  SAY THE ANSWER OUT LOUD
                </h2>
              </>
            ) : bzStep === 'locked' && me.buzzerStatus === 'queue' ? (
              <>
                <div className="q-type-tag">
                  BUZZER FINAL · QUESTION {bz.promptIndex + 1} OF {bz.totalPrompts}
                </div>
                <div className="mono" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {bz.winnerCode} is answering
                </div>
                <div className="display-italic" style={{ fontSize: 72, color: 'var(--accent-blue)' }}>
                  {ORD[(me.buzzerQueuePos ?? 2) - 1] || `${me.buzzerQueuePos}th`}
                </div>
                <p className="phone-sub">in line. If they are wrong, it&apos;s you.</p>
              </>
            ) : (
              <>
                <div className="q-type-tag">
                  {bzStep === 'done'
                    ? 'BUZZER FINAL · DONE'
                    : `BUZZER FINAL · QUESTION ${bz.promptIndex + 1} OF ${bz.totalPrompts}`}
                </div>
                {bz.awarded?.id === me.id ? (
                  <>
                    <div className="display-italic" style={{ fontSize: 56, color: 'var(--accent-green)' }}>
                      +{bz.awarded.pts}
                    </div>
                    <div className="mono" style={{ fontSize: 13 }}>
                      Correct!
                    </div>
                  </>
                ) : bz.revealedAnswer ? (
                  <>
                    <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      Answer
                    </div>
                    <div className="display-italic" style={{ fontSize: 26, color: 'var(--accent-green)' }}>
                      {bz.revealedAnswer}
                    </div>
                  </>
                ) : null}
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12 }}>
                  Your score
                </div>
                <div className="display-italic" style={{ fontSize: 72 }}>
                  {me.buzzerScore}
                </div>
              </>
            )}
          </section>
        ) : phase === 'podium' && state ? (
          <section className="card question-card" style={{ textAlign: 'center' }}>
            {(() => {
              const top3 = state.standings.slice(0, 3);
              const myPodIdx = top3.findIndex((s) => s.id === me.id);
              return (
                <>
                  <div className="phone-caret">
                    &gt; {bz?.ran ? 'Buzzer final podium' : 'Race podium'}
                  </div>
                  <h2 className="display-italic" style={{ fontSize: 40, margin: 0 }}>
                    {myPodIdx >= 0 ? 'ON THE PODIUM!' : 'PODIUM'}
                  </h2>
                  <div className="spectate-list">
                    {top3.map((s) => (
                      <div
                        key={s.id}
                        className={`spectate-row ${s.id === me.id ? 'mine' : ''}`}
                      >
                        <strong className="mono">P{s.pos}</strong>
                        <span className="driver-code">{s.held ? '•••' : s.code}</span>
                        <span style={{ flex: 1, textAlign: 'left' }}>
                          {s.held ? 'Hidden' : s.name}
                        </span>
                        <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                          {bz?.ran
                            ? `${s.buzzerScore} pts`
                            : s.finished
                              ? formatDurationMs(s.finishTimeMs)
                              : `${s.currentIndex}/${s.totalQuestions}`}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="phone-sub">
                    {myPodIdx >= 0
                      ? `P${myPodIdx + 1}. Come up and say hi.`
                      : `You finished P${me.pos} of ${state.playerCount}.`}
                  </p>
                </>
              );
            })()}
          </section>
        ) : (
          /* Chequered flag / finished / DNF */
          <section className="card question-card" style={{ textAlign: 'center', padding: '26px 18px' }}>
            {!me.dnf ? <div className="chequered-bar" /> : null}
            <div className="phone-caret">
              &gt; {me.dnf ? 'Did not finish' : phase === 'finished' ? 'Final result' : 'Chequered flag!'}
            </div>
            <h2
              className="display-italic"
              style={{
                fontSize: 64,
                margin: 0,
                color: me.dnf
                  ? 'var(--text-muted)'
                  : me.pos === 1
                    ? 'var(--accent-amber)'
                    : '#81c995'
              }}
            >
              {me.dnf ? 'DNF' : `P${me.pos}`}
            </h2>
            <div className="mono" style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              of {state?.playerCount ?? 1} racers
            </div>
            <div className="stat-pair-grid">
              <div className="stat-box">
                <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {me.dnf ? 'Answered' : 'Time'}
                </span>
                <strong className="mono" style={{ fontSize: 20 }}>
                  {me.dnf ? `${me.currentIndex}/${me.totalQuestions}` : formatDurationMs(me.finishTimeMs)}
                </strong>
              </div>
              <div className="stat-box">
                <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  Pit stops
                </span>
                <strong className="mono" style={{ fontSize: 20 }}>
                  {me.pitCount}
                </strong>
              </div>
            </div>
            <p className="phone-sub">
              {phase === 'finished'
                ? state?.buzzerEnabled && me.pos <= 5
                  ? 'Top 5! Stay close, the buzzer final is next.'
                  : 'Great drive. Eyes on the podium.'
                : 'Watch the big screen while the others finish.'}
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default function PlayPage() {
  return (
    <Suspense
      fallback={
        <div className="phone-root">
          <F3Header compact phase="ready" />
          <main className="phone-shell">
            <div className="phone-caret">&gt; Connecting to race server...</div>
          </main>
        </div>
      }
    >
      <PlayClient />
    </Suspense>
  );
}
