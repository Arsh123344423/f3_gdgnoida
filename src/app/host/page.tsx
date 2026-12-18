'use client';

import React, { useEffect, useState } from 'react';
import { AccessGate } from '@/components/AccessGate';
import { F3Header } from '@/components/F3Header';
import { postJson, useF3State } from '@/hooks/useF3State';
import { formatDurationMs, lapKindLabel } from '@/lib/format';
import type { LapConfig, LapKind, PublicState } from '@/lib/types';

type HostTab = 'live' | 'players' | 'questions' | 'buzzer';

const PRESET_MESSAGES = [
  'Last lap, push!',
  'Wi-Fi is slow, hang tight',
  'Pizza outside after the race',
  'Podium in 2 minutes'
];

function HostContent() {
  const { state, setState } = useF3State('host');
  const [activeTab, setActiveTab] = useState<HostTab>('live');
  const [msgInput, setMsgInput] = useState('');
  const [draftLaps, setDraftLaps] = useState<LapConfig[] | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [armedKey, setArmedKey] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  const phase = state?.phase || 'ready';
  const lockedLaps = phase !== 'ready' && phase !== 'grid_open';

  useEffect(() => {
    if (!state) return;
    if (!draftLaps || lockedLaps) {
      setDraftLaps(state.lapsConfig.map((l) => ({ ...l })));
    }
  }, [state, lockedLaps, draftLaps]);

  useEffect(() => {
    if (!armedKey) return;
    const t = setTimeout(() => setArmedKey(null), 3000);
    return () => clearTimeout(t);
  }, [armedKey]);

  async function runAction(fn: () => Promise<PublicState>) {
    setErrorMsg('');
    try {
      const updated = await fn();
      setState(updated);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Action failed');
    }
  }

  function armOrRun(key: string, fn: () => Promise<PublicState>) {
    if (armedKey === key) {
      setArmedKey(null);
      runAction(fn);
    } else {
      setArmedKey(key);
    }
  }

  const bz = state?.buzzer;
  const bzStep = bz?.step || 'intro';
  const answerer = bz?.winnerId
    ? state?.standings.find((s) => s.id === bz.winnerId) || null
    : null;

  type NextStepMeta = {
    heading: string;
    desc: string;
    btnTitle: string;
    btnSub: string;
    arrow: string;
    disabled: boolean;
    tone: 'default' | 'go' | 'danger';
    confirmKey?: string;
    onClick: () => void;
    stepIdx: number;
  };

  function getHeroMeta(): NextStepMeta {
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
        onClick: () => runAction(() => postJson('/api/host/advance')),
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
        onClick: () => runAction(() => postJson('/api/host/advance')),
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
        onClick: () => {},
        stepIdx: 1
      };
    }
    if (phase === 'racing' || phase === 'paused' || phase === 'stopped') {
      const heading =
        phase === 'paused' ? 'PAUSED' : phase === 'stopped' ? 'STOPPED' : 'RACING';
      const desc =
        phase === 'paused'
          ? 'Safety car. Every clock is frozen.'
          : phase === 'stopped'
            ? 'Red flag. Restart the race or end it.'
            : `${state?.finishedCount || 0} of ${state?.playerCount || 0} finished.`;
      const isArmed = armedKey === 'end_race';
      return {
        heading,
        desc,
        btnTitle: isArmed ? 'TAP AGAIN TO CONFIRM' : 'END THE RACE',
        btnSub: isArmed
          ? `${racingCount} still racing will get DNF`
          : 'Anyone still racing gets DNF',
        arrow: '→',
        disabled: false,
        tone: 'danger',
        confirmKey: 'end_race',
        onClick: () =>
          armOrRun('end_race', () => postJson('/api/host/advance', { action: 'advance' })),
        stepIdx: 1
      };
    }
    if (phase === 'finished') {
      return {
        heading: 'FINISHED',
        desc: state?.buzzerEnabled
          ? 'Results are locked. The top 5 are ready for the buzzer final.'
          : 'Results are locked. Show the podium!',
        btnTitle: state?.buzzerEnabled ? 'START THE BUZZER ROUND' : 'SHOW THE PODIUM',
        btnSub: state?.buzzerEnabled
          ? 'The top 5 go to the final'
          : 'Top 3 on the big screen',
        arrow: '→',
        disabled: false,
        tone: 'default',
        onClick: () => runAction(() => postJson('/api/host/advance')),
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
          onClick: () => runAction(() => postJson('/api/host/buzzer-judge', { action: 'next' })),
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
          onClick: () => runAction(() => postJson('/api/host/buzzer-judge', { action: 'show' })),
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
          onClick: () => {},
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
          onClick: () => {},
          stepIdx: idx
        };
      }
      if (bzStep === 'locked') {
        const codeLabel = answerer ? (answerer.held ? '•••' : answerer.code) : '';
        return {
          heading: `${codeLabel} BUZZED`,
          desc: `${answerer ? (answerer.held ? 'Racer' : answerer.name) : ''} answers out loud. You judge.`,
          btnTitle: `CORRECT · +${bz.pts} TO ${codeLabel}`,
          btnSub: 'They answer out loud. Was it right?',
          arrow: '→',
          disabled: false,
          tone: 'go',
          onClick: () =>
            runAction(() => postJson('/api/host/buzzer-judge', { action: 'judge', ok: true })),
          stepIdx: idx
        };
      }
      if (bzStep === 'reveal') {
        const moreLeft = bz.promptIndex + 1 < bz.totalPrompts;
        return {
          heading: 'ANSWER SHOWN',
          desc: bz.awarded
            ? `+${bz.awarded.pts} to ${bz.awarded.name}.`
            : 'No points this time.',
          btnTitle: moreLeft ? `GO TO QUESTION ${bz.promptIndex + 2}` : 'SHOW FINAL SCORES',
          btnSub: moreLeft
            ? `${bz.totalPrompts - bz.promptIndex - 1} more to play`
            : 'That was the last question',
          arrow: '→',
          disabled: false,
          tone: 'default',
          onClick: () =>
            runAction(() =>
              postJson('/api/host/buzzer-judge', { action: moreLeft ? 'next' : 'finish' })
            ),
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
        onClick: () => runAction(() => postJson('/api/host/advance')),
        stepIdx: idx
      };
    }

    const isRestartArmed = armedKey === 'new_race';
    return {
      heading: 'PODIUM',
      desc: 'The top 3 are on the big screen.',
      btnTitle: isRestartArmed ? 'TAP AGAIN TO CONFIRM' : 'NEW RACE',
      btnSub: isRestartArmed
        ? 'All racers are cleared'
        : 'Clears the racers, keeps the questions',
      arrow: '→',
      disabled: false,
      tone: isRestartArmed ? 'danger' : 'default',
      onClick: () => armOrRun('new_race', () => postJson('/api/host/advance')),
      stepIdx: stepsHasBuzzer ? 3 : 2
    };
  }

  const hero = getHeroMeta();
  const progressSteps =
    state?.buzzerEnabled || bz?.ran
      ? ['Open grid', 'Race', 'Buzzer final', 'Podium']
      : ['Open grid', 'Race', 'Podium'];

  const heldPlayers = (state?.standings || []).filter((s) => s.held);
  const okPlayers = (state?.standings || []).filter((s) => !s.held);
  const availableCounts = state?.availableCounts || { words: 10, picture: 10, order: 5, tf: 4 };

  const clockLabelOverride = phase === 'buzzer' ? 'Question' : 'Race clock';
  const clockTextOverride =
    phase === 'buzzer' && bz
      ? bzStep === 'intro'
        ? '—'
        : bzStep === 'done'
          ? 'Done'
          : `${bz.promptIndex + 1}/${bz.totalPrompts}`
      : undefined;

  const renderBuzzerJudgeDesk = () => {
    if (!state || !bz) return null;
    const finalists = bz.eligibleIds
      .map((id) => state.standings.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
    const canSwap = state.standings.some(
      (s) => !bz.eligibleIds.includes(s.id) && !bz.swappedIds.includes(s.id)
    );
    const ord = ['1st', '2nd', '3rd', '4th', '5th'];

    return (
      <section className="card panel-section">
        <div className="judge-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {bzStep === 'intro' ? (
              <>
                <h2 className="panel-title">Finalists</h2>
                <p className="phase-desc">
                  Someone left the room? Swap them. The next racer in the ranking takes the seat.
                </p>
                {finalists.map((f) => (
                  <div key={f.id} className="judge-row">
                    <span className="driver-code p1">{f.held ? '•••' : f.code}</span>
                    <span style={{ flex: 1, fontWeight: 500 }}>
                      {f.held ? 'Name hidden' : f.name}
                    </span>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      P{f.pos}
                    </span>
                    <button
                      className="btn-secondary"
                      type="button"
                      disabled={!canSwap}
                      onClick={() =>
                        runAction(() =>
                          postJson('/api/host/buzzer-judge', { action: 'swap', playerId: f.id })
                        )
                      }
                    >
                      Swap
                    </button>
                  </div>
                ))}
              </>
            ) : bzStep === 'done' ? (
              <>
                <h2 className="panel-title">Final order</h2>
                <p className="phase-desc">
                  Equal scores: the better race position goes first. Or play a tie-break.
                </p>
                {finalists.map((f, i) => (
                  <div key={f.id} className="judge-row">
                    <span className="driver-code p1">{f.held ? '•••' : f.code}</span>
                    <span style={{ flex: 1, fontWeight: 500 }}>
                      {f.held ? 'Name hidden' : f.name}
                    </span>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                      P{i + 1} · {f.buzzerScore} pts
                    </span>
                  </div>
                ))}
              </>
            ) : (
              <>
                <div className="mono" style={{ fontSize: 11, color: ['open', 'locked', 'reveal'].includes(bzStep) ? 'var(--accent-green)' : 'var(--text-muted)' }}>
                  {['open', 'locked', 'reveal'].includes(bzStep)
                    ? '● ON THE BIG SCREEN'
                    : '○ HIDDEN FROM THE BIG SCREEN'}
                </div>
                <div style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.3 }}>
                  {bz.prompt}
                </div>
                <div className="host-answer-box">
                  <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    Answer · {bzStep === 'reveal' ? 'now on the big screen' : 'only you see this'}
                  </span>
                  <strong>{bz.hint || ''}</strong>
                </div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                  BUZZ ORDER
                </div>
                {bz.buzzes.length === 0 ? (
                  <div className="phase-desc">
                    {bzStep === 'open'
                      ? 'Waiting for the first buzz...'
                      : bzStep === 'reveal'
                        ? 'Nobody buzzed.'
                        : 'Buzzes appear here, fastest first.'}
                  </div>
                ) : (
                  bz.buzzes.map((entry, idx) => {
                    const isOut = bz.outIds.includes(entry.id);
                    return (
                      <div
                        key={entry.id}
                        className="judge-row"
                        style={{
                          opacity: isOut ? 0.42 : 1,
                          textDecoration: isOut ? 'line-through' : 'none'
                        }}
                      >
                        <span className="driver-code">{entry.held ? '•••' : entry.code}</span>
                        <span style={{ flex: 1 }}>
                          {ord[idx] || `${idx + 1}th`} · {entry.held ? 'Hidden' : entry.name}
                        </span>
                        <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                          {formatDurationMs(entry.timeMs)}
                        </span>
                      </div>
                    );
                  })
                )}
              </>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="panel-title">Scores</h2>
              <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                +{bz.pts} right{bz.wrongPenalty ? ` · -${bz.wrongPenalty} wrong` : ''}
              </span>
            </div>
            {finalists.map((f) => {
              const isAnswering = bzStep === 'locked' && bz.winnerId === f.id;
              const isOut = bz.outIds.includes(f.id);
              const qIdx = bz.buzzes.findIndex((z) => z.id === f.id);
              const badge =
                bzStep === 'reveal' && bz.awarded?.id === f.id
                  ? 'Correct'
                  : isOut
                    ? 'Out'
                    : isAnswering
                      ? 'Answering'
                      : bzStep === 'locked' && qIdx >= 0
                        ? `${ord[qIdx]} in line`
                        : '';
              return (
                <div
                  key={f.id}
                  className={`score-adjust-row ${isAnswering ? 'answering' : ''} ${isOut ? 'out' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <span className={`driver-code ${isAnswering ? 'p1' : ''}`}>
                      {f.held ? '•••' : f.code}
                    </span>
                    <span
                      style={{
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {f.held ? 'Hidden' : f.name}
                    </span>
                    {badge ? (
                      <span className="mono" style={{ fontSize: 10, color: 'var(--accent-blue)' }}>
                        {badge}
                      </span>
                    ) : null}
                  </div>
                  <div className="pts-btn-group">
                    <button
                      type="button"
                      className="pts-btn neg"
                      onClick={() =>
                        runAction(() =>
                          postJson('/api/host/buzzer-judge', {
                            action: 'points',
                            playerId: f.id,
                            delta: -5
                          })
                        )
                      }
                    >
                      -5
                    </button>
                    <strong className="mono" style={{ minWidth: 34, textAlign: 'center' }}>
                      {f.buzzerScore}
                    </strong>
                    <button
                      type="button"
                      className="pts-btn pos"
                      onClick={() =>
                        runAction(() =>
                          postJson('/api/host/buzzer-judge', {
                            action: 'points',
                            playerId: f.id,
                            delta: 5
                          })
                        )
                      }
                    >
                      +5
                    </button>
                    <button
                      type="button"
                      className="pts-btn pos"
                      onClick={() =>
                        runAction(() =>
                          postJson('/api/host/buzzer-judge', {
                            action: 'points',
                            playerId: f.id,
                            delta: 10
                          })
                        )
                      }
                    >
                      +10
                    </button>
                  </div>
                </div>
              );
            })}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                paddingTop: 8,
                borderTop: '1px solid var(--border-hairline)'
              }}
            >
              <span className="phase-desc" style={{ fontSize: 12 }}>
                {bz.log[0]
                  ? `Last: ${bz.log[0].pts > 0 ? '+' : ''}${bz.log[0].pts} ${bz.log[0].code} · ${bz.log[0].why}`
                  : 'No points given yet.'}
              </span>
              <button
                className="btn-secondary"
                type="button"
                disabled={bz.log.length === 0}
                onClick={() =>
                  runAction(() => postJson('/api/host/buzzer-judge', { action: 'undo' }))
                }
              >
                Undo last
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  return (
    <div>
      <F3Header
        subtitle="Race control"
        phase={phase}
        clockSeconds={state?.clockSeconds ?? 0}
        clockLabelOverride={clockLabelOverride}
        clockTextOverride={clockTextOverride}
        showClock
      />

      <main className="host-shell">
        <section className="card control-hero" aria-label="Race control">
          <div className="control-hero-top">
            <div>
              <div className="now-label">Now</div>
              <h1 className="display-italic phase-heading">{hero.heading}</h1>
              <p className="phase-desc">{hero.desc}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                className={`btn-secondary ${armedKey === 'reset_all' ? 'armed-warn' : ''}`}
                type="button"
                onClick={() =>
                  armOrRun('reset_all', () =>
                    postJson('/api/host/advance', { action: 'reset' })
                  )
                }
              >
                {armedKey === 'reset_all' ? 'Tap again to restart' : 'Restart'}
              </button>
            </div>
          </div>

          <div
            className="stage-track"
            style={{ gridTemplateColumns: `repeat(${progressSteps.length}, 1fr)` }}
            aria-label="Race progress"
          >
            {progressSteps.map((label, idx) => (
              <div
                key={label}
                className={`stage-step ${
                  idx < hero.stepIdx ? 'done' : idx === hero.stepIdx ? 'active' : ''
                }`}
              >
                <div className="stage-bar" />
                <span className="stage-name">{label}</span>
              </div>
            ))}
          </div>

          <button
            className={`big-action-btn ${
              hero.tone === 'danger' ? 'danger' : hero.tone === 'go' ? 'go' : ''
            } ${armedKey === 'end_race' || armedKey === 'new_race' ? 'armed' : ''}`}
            type="button"
            disabled={hero.disabled}
            onClick={hero.onClick}
          >
            <span>
              <span className="big-action-title">{hero.btnTitle}</span>
              <span className="big-action-sub">{hero.btnSub}</span>
            </span>
            {hero.arrow ? (
              <span className="big-action-arrow" aria-hidden="true">
                {hero.arrow}
              </span>
            ) : null}
          </button>

          {/* Secondary Race & Buzzer Controls */}
          {phase === 'racing' || phase === 'paused' ? (
            <div className="sec-controls">
              <button
                className="btn-secondary warn-text"
                type="button"
                onClick={() =>
                  runAction(() =>
                    postJson('/api/host/advance', {
                      action: phase === 'paused' ? 'resume' : 'pause'
                    })
                  )
                }
              >
                {phase === 'paused' ? 'Resume race' : 'Pause · safety car'}
              </button>
              <button
                className="btn-secondary danger-text"
                type="button"
                onClick={() =>
                  runAction(() => postJson('/api/host/advance', { action: 'stop' }))
                }
              >
                Stop · red flag
              </button>
            </div>
          ) : null}

          {phase === 'stopped' ? (
            <div className="sec-controls">
              <button
                className="btn-secondary go-text"
                type="button"
                onClick={() =>
                  runAction(() => postJson('/api/host/advance', { action: 'resume' }))
                }
              >
                Restart the race
              </button>
            </div>
          ) : null}

          {phase === 'buzzer' && bzStep === 'locked' ? (
            <div className="sec-controls">
              <button
                className="btn-secondary danger-text"
                type="button"
                onClick={() =>
                  runAction(() =>
                    postJson('/api/host/buzzer-judge', { action: 'judge', ok: false })
                  )
                }
              >
                Wrong{bz?.wrongPenalty ? ` · -${bz.wrongPenalty}` : ''} · next in line
              </button>
              <button
                className="btn-secondary warn-text"
                type="button"
                onClick={() =>
                  runAction(() => postJson('/api/host/buzzer-judge', { action: 'reveal' }))
                }
              >
                Skip · show answer
              </button>
            </div>
          ) : null}

          {phase === 'buzzer' && bzStep === 'open' ? (
            <div className="sec-controls">
              <button
                className="btn-secondary warn-text"
                type="button"
                onClick={() =>
                  runAction(() => postJson('/api/host/buzzer-judge', { action: 'reveal' }))
                }
              >
                Nobody knows · show answer
              </button>
            </div>
          ) : null}

          {phase === 'buzzer' && bzStep === 'done' && bz && bz.totalPrompts < bz.maxPrompts ? (
            <div className="sec-controls">
              <button
                className="btn-secondary warn-text"
                type="button"
                onClick={() =>
                  runAction(() => postJson('/api/host/buzzer-judge', { action: 'extra' }))
                }
              >
                Tie-break · one more question
              </button>
            </div>
          ) : null}

          {errorMsg ? <div className="error-inline">{errorMsg}</div> : null}
        </section>

        {state && state.heldCount > 0 ? (
          <div className="held-alert">
            <div>
              <strong style={{ color: 'var(--accent-amber)' }}>
                {state.heldCount} {state.heldCount === 1 ? 'name' : 'names'} to check
              </strong>
              <span style={{ color: 'var(--text-secondary)', marginLeft: 8, fontSize: 13 }}>
                Hidden on the big screen as •••
              </span>
            </div>
            <button
              className="btn-secondary"
              type="button"
              onClick={() => setActiveTab('players')}
            >
              Check →
            </button>
          </div>
        ) : null}

        <nav className="host-tabs" role="tablist" aria-label="Host sections">
          {(
            [
              ['live', 'Live'],
              [
                'players',
                `Players · ${state?.playerCount ?? 0}${
                  state?.heldCount ? ` (${state.heldCount} held)` : ''
                }`
              ],
              ['questions', 'Questions'],
              ['buzzer', `Buzzer round · ${state?.buzzerEnabled ? 'on' : 'off'}`]
            ] as [HostTab, string][]
          ).map(([tabKey, label]) => (
            <button
              key={tabKey}
              className={`host-tab ${activeTab === tabKey ? 'active' : ''}`}
              role="tab"
              aria-selected={activeTab === tabKey}
              type="button"
              onClick={() => setActiveTab(tabKey)}
            >
              {label}
            </button>
          ))}
        </nav>

        {activeTab === 'live' ? (
          <>
            {phase === 'ready' || phase === 'grid_open' ? (
              <section className="card panel-section">
                <h2 className="panel-title">Before you open the grid</h2>

                <div className="setting-row first">
                  <div className="setting-main">
                    <button
                      className="switch-btn"
                      type="button"
                      role="switch"
                      aria-checked={Boolean(state?.buzzerEnabled)}
                      aria-label="Toggle buzzer bonus round"
                      onClick={() =>
                        runAction(() =>
                          postJson('/api/host/config', { buzzerEnabled: !state?.buzzerEnabled })
                        )
                      }
                    >
                      <span className="switch-thumb" />
                    </button>
                    <div>
                      <div className="setting-label">
                        {state?.buzzerEnabled ? 'Buzzer round on' : 'Buzzer round off'}
                      </div>
                      <div className="setting-sub">
                        {state?.buzzerEnabled
                          ? `Top 5 play ${bz?.totalPrompts ?? 4} quick-fire questions after the race.`
                          : 'Off. The race goes straight to the podium.'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="setting-row">
                  <div className="setting-main">
                    <span className="setting-count">{state?.totalQuestions ?? 25}</span>
                    <div>
                      <div className="setting-label">Race questions</div>
                      <div className="setting-sub">
                        {state
                          ? state.lapsConfig
                              .map(
                                (l, idx) =>
                                  `Lap ${idx + 1} (${l.name}): ${l.count} ${lapKindLabel(l.kind).toLowerCase()}`
                              )
                              .join(' · ')
                          : 'Lap 1: 10 text · Lap 2: 10 picture · Lap 3: 5 order'}
                      </div>
                    </div>
                  </div>
                  <button
                    className="btn-secondary"
                    type="button"
                    disabled={lockedLaps}
                    onClick={() => setActiveTab('questions')}
                  >
                    Edit
                  </button>
                </div>
              </section>
            ) : phase === 'buzzer' ? (
              renderBuzzerJudgeDesk()
            ) : (
              <section className="card panel-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 className="panel-title">
                    {phase === 'finished' || phase === 'podium' ? 'Results' : 'Live top 10'}
                  </h2>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {state?.playerCount ?? 0} racers · {state?.finishedCount ?? 0} finished
                  </span>
                </div>
                {!state || state.standings.length === 0 ? (
                  <div className="phase-desc">No racers joined this heat.</div>
                ) : (
                  <div>
                    {state.standings.slice(0, 10).map((s) => (
                      <div
                        key={s.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '7px 0',
                          borderBottom: '1px solid var(--border-hairline)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span className="mono" style={{ width: 28, color: 'var(--text-muted)' }}>
                            P{s.pos}
                          </span>
                          <span
                            className={`driver-code ${
                              s.pos === 1 ? 'p1' : s.inPit ? 'pit' : s.finished ? 'finished' : ''
                            }`}
                          >
                            {s.held ? '•••' : s.code}
                          </span>
                          <span style={{ fontWeight: 500 }}>
                            {s.held ? 'Name being checked' : s.name}
                          </span>
                        </div>
                        <div className="mono" style={{ fontSize: 12 }}>
                          {s.dnf ? (
                            <span style={{ color: 'var(--text-muted)' }}>DNF</span>
                          ) : s.inPit ? (
                            <span className="pit-badge">PIT {(s.pitRemainingMs / 1000).toFixed(1)}s</span>
                          ) : s.finished ? (
                            <span style={{ color: '#81c995' }}>FIN {formatDurationMs(s.finishTimeMs)}</span>
                          ) : (
                            <span style={{ color: 'var(--text-secondary)' }}>
                              {s.currentIndex}/{s.totalQuestions} · L{s.lap}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            <section className="card panel-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <h2 className="panel-title">Message on the big screen and phones</h2>
                {state?.broadcastMessage?.text ? (
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={() => {
                      setMsgInput('');
                      runAction(() => postJson('/api/host/message', { text: '' }));
                    }}
                  >
                    Clear
                  </button>
                ) : null}
              </div>
              <div className="chip-row">
                {PRESET_MESSAGES.map((chipText) => (
                  <button
                    key={chipText}
                    className="msg-chip"
                    type="button"
                    onClick={() => {
                      setMsgInput(chipText);
                      runAction(() => postJson('/api/host/message', { text: chipText }));
                    }}
                  >
                    {chipText}
                  </button>
                ))}
              </div>
              <form
                className="msg-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  runAction(() => postJson('/api/host/message', { text: msgInput }));
                }}
              >
                <input
                  className="text-input"
                  type="text"
                  maxLength={72}
                  value={msgInput}
                  onChange={(e) => setMsgInput(e.target.value)}
                  placeholder="Or type your own (72 characters)"
                  aria-label="Broadcast message"
                />
                <button className="btn-send" type="submit">
                  Send
                </button>
              </form>
              {state?.broadcastMessage?.text ? (
                <div className="broadcast-banner">
                  <span className="broadcast-tag">On air</span>
                  <span>{state.broadcastMessage.text}</span>
                </div>
              ) : null}
            </section>
          </>
        ) : null}

        {activeTab === 'players' ? (
          <section className="card panel-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="panel-title">Racers on the grid</h2>
              <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {state?.playerCount ?? 0} / 150 joined
              </span>
            </div>
            {!state || state.standings.length === 0 ? (
              <div className="phase-desc" style={{ padding: '10px 0' }}>
                No racers on the grid yet. Open the grid so players can scan the QR code and join.
              </div>
            ) : (
              <>
                {heldPlayers.map((s) => (
                  <div key={s.id} className="held-player-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
                      <span className="driver-code pit">{s.code}</span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600 }}>{s.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          Hidden on the big screen as ••• until you approve or rename
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button
                        className="btn-secondary go-text"
                        type="button"
                        onClick={() =>
                          runAction(() =>
                            postJson('/api/host/moderate-player', {
                              playerId: s.id,
                              action: 'approve'
                            })
                          )
                        }
                      >
                        OK
                      </button>
                      <button
                        className="btn-secondary"
                        type="button"
                        onClick={() => {
                          setRenamingId(s.id);
                          setRenameValue(s.name);
                        }}
                      >
                        Rename
                      </button>
                      <button
                        className="btn-secondary danger-text"
                        type="button"
                        onClick={() =>
                          runAction(() =>
                            postJson('/api/host/moderate-player', {
                              playerId: s.id,
                              action: 'remove'
                            })
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                <div className="table-wrap">
                  <table className="f3-table">
                    <thead>
                      <tr>
                        <th>Pos</th>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Progress</th>
                        <th>Status</th>
                        <th>Best split</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {okPlayers.map((s) => (
                        <tr key={s.id}>
                          <td className="mono">P{s.pos}</td>
                          <td>
                            <span className={`driver-code ${s.pos === 1 ? 'p1' : ''}`}>{s.code}</span>
                          </td>
                          <td>
                            {renamingId === s.id ? (
                              <form
                                style={{ display: 'flex', gap: 6 }}
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  runAction(() =>
                                    postJson('/api/host/moderate-player', {
                                      playerId: s.id,
                                      action: 'rename',
                                      name: renameValue
                                    })
                                  ).then(() => setRenamingId(null));
                                }}
                              >
                                <input
                                  className="text-input"
                                  style={{ padding: '4px 8px', width: 130 }}
                                  value={renameValue}
                                  maxLength={18}
                                  onChange={(e) => setRenameValue(e.target.value)}
                                />
                                <button className="btn-secondary go-text" type="submit">
                                  Save
                                </button>
                                <button
                                  className="btn-secondary"
                                  type="button"
                                  onClick={() => setRenamingId(null)}
                                >
                                  Cancel
                                </button>
                              </form>
                            ) : (
                              s.name
                            )}
                          </td>
                          <td className="mono">
                            {s.finished
                              ? 'Done'
                              : s.dnf
                                ? `DNF (${s.currentIndex}/${s.totalQuestions})`
                                : `${s.currentIndex}/${s.totalQuestions} (L${s.lap})`}
                          </td>
                          <td>
                            {s.inPit ? (
                              <span className="pit-badge">PIT {(s.pitRemainingMs / 1000).toFixed(1)}s</span>
                            ) : s.finished ? (
                              'Finished'
                            ) : s.dnf ? (
                              'DNF'
                            ) : phase === 'racing' ? (
                              'On track'
                            ) : (
                              'On grid'
                            )}
                          </td>
                          <td className="mono">{formatDurationMs(s.bestSplitMs)}</td>
                          <td style={{ textAlign: 'right' }}>
                            <div style={{ display: 'inline-flex', gap: 6 }}>
                              <button
                                className="btn-secondary"
                                type="button"
                                onClick={() => {
                                  setRenamingId(s.id);
                                  setRenameValue(s.name);
                                }}
                              >
                                Rename
                              </button>
                              <button
                                className="btn-secondary danger-text"
                                type="button"
                                onClick={() =>
                                  runAction(() =>
                                    postJson('/api/host/moderate-player', {
                                      playerId: s.id,
                                      action: 'remove'
                                    })
                                  )
                                }
                              >
                                Remove
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        ) : null}

        {activeTab === 'questions' ? (
          <section className="card panel-section">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap'
              }}
            >
              <div>
                <h2 className="panel-title">
                  Lap format &amp; questions ({state?.totalQuestions ?? 25} total)
                </h2>
                <div className="setting-sub">
                  {lockedLaps
                    ? 'Laps are locked while a race is running. Restart after podium to edit.'
                    : 'Default: 10 Text MCQ, 10 Picture, 5 Order-wise (25 questions). Edit up to 8 laps.'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  className="btn-secondary"
                  type="button"
                  disabled={lockedLaps || !draftLaps || draftLaps.length >= 8}
                  onClick={() =>
                    draftLaps &&
                    setDraftLaps([...draftLaps, { name: `Lap ${draftLaps.length + 1}`, kind: 'tf', count: 2 }])
                  }
                >
                  + Add lap
                </button>
                <button
                  className="btn-send"
                  type="button"
                  disabled={lockedLaps || !draftLaps}
                  onClick={() =>
                    draftLaps && runAction(() => postJson('/api/host/config', { lapsConfig: draftLaps }))
                  }
                >
                  Apply laps
                </button>
              </div>
            </div>

            <div>
              {(draftLaps || []).map((lap, idx) => {
                const maxForKind = availableCounts[lap.kind] || 10;
                return (
                  <div key={idx} className="lap-row-extended">
                    <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                      LAP {idx + 1}
                    </span>
                    <input
                      className="text-input"
                      type="text"
                      maxLength={24}
                      disabled={lockedLaps}
                      value={lap.name || ''}
                      placeholder={`Lap ${idx + 1} name`}
                      aria-label={`Name of lap ${idx + 1}`}
                      onChange={(e) => {
                        const next = [...(draftLaps || [])];
                        next[idx] = { ...next[idx], name: e.target.value };
                        setDraftLaps(next);
                      }}
                    />
                    <select
                      className="select-input"
                      value={lap.kind}
                      disabled={lockedLaps}
                      onChange={(e) => {
                        const next = [...(draftLaps || [])];
                        const newKind = e.target.value as LapKind;
                        const maxN = availableCounts[newKind] || 10;
                        next[idx] = {
                          ...next[idx],
                          kind: newKind,
                          count: Math.min(next[idx].count, maxN)
                        };
                        setDraftLaps(next);
                      }}
                    >
                      <option value="words">Text (MCQ · {availableCounts.words})</option>
                      <option value="picture">Picture ({availableCounts.picture})</option>
                      <option value="order">Put in order ({availableCounts.order})</option>
                      <option value="tf">True or False ({availableCounts.tf})</option>
                    </select>
                    <input
                      className="text-input mono"
                      type="number"
                      min={1}
                      max={maxForKind}
                      disabled={lockedLaps}
                      value={lap.count}
                      aria-label={`Questions in lap ${idx + 1}`}
                      onChange={(e) => {
                        const next = [...(draftLaps || [])];
                        next[idx] = {
                          ...next[idx],
                          count: Math.max(1, Math.min(maxForKind, Number(e.target.value) || 1))
                        };
                        setDraftLaps(next);
                      }}
                    />
                    <button
                      className="btn-secondary"
                      type="button"
                      disabled={lockedLaps || (draftLaps?.length ?? 0) <= 1}
                      onClick={() => {
                        if (!draftLaps || draftLaps.length <= 1) return;
                        setDraftLaps(draftLaps.filter((_, i) => i !== idx));
                      }}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 12 }}>
              <h3 className="panel-title" style={{ marginBottom: 8 }}>
                Active race deck ({state?.deckPreview?.length ?? 0} questions)
              </h3>
              {(state?.deckPreview || []).map((q) => (
                <div key={q.instanceId} className="deck-item">
                  <span className="mono" style={{ color: 'var(--text-muted)', minWidth: 62 }}>
                    L{q.lap} · Q{q.index}
                  </span>
                  <span
                    className="mono"
                    style={{
                      color: 'var(--accent-blue)',
                      minWidth: 66,
                      fontSize: 11,
                      textTransform: 'uppercase'
                    }}
                  >
                    {q.type}
                  </span>
                  <span>{q.prompt}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {activeTab === 'buzzer' ? (
          <section className="card panel-section">
            <h2 className="panel-title">Top-5 Buzzer Final</h2>
            <p className="phase-desc">
              When enabled, the top 5 racers advance from the chequered flag to a live buzzer
              showdown. First to buzz answers out loud, and you award the points.
            </p>
            <div className="setting-row first">
              <div className="setting-main">
                <button
                  className="switch-btn"
                  type="button"
                  role="switch"
                  disabled={phase === 'buzzer' || phase === 'podium'}
                  aria-checked={Boolean(state?.buzzerEnabled)}
                  aria-label="Enable buzzer bonus round"
                  onClick={() =>
                    runAction(() =>
                      postJson('/api/host/config', { buzzerEnabled: !state?.buzzerEnabled })
                    )
                  }
                >
                  <span className="switch-thumb" />
                </button>
                <div>
                  <div className="setting-label">
                    {state?.buzzerEnabled ? 'Buzzer round is ON' : 'Buzzer round is OFF'}
                  </div>
                  <div className="setting-sub">Toggle anytime before the buzzer final starts.</div>
                </div>
              </div>
            </div>

            {state?.buzzerEnabled && bz ? (
              <div className="buzzer-settings-grid">
                <div>
                  <div className="now-label">Questions</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      className="btn-secondary"
                      type="button"
                      disabled={bz.totalPrompts <= (phase === 'buzzer' ? bz.promptIndex + 1 : 1)}
                      onClick={() =>
                        runAction(() =>
                          postJson('/api/host/config', {
                            buzzerPromptCount: bz.totalPrompts - 1
                          })
                        )
                      }
                    >
                      -
                    </button>
                    <strong className="mono" style={{ minWidth: 24, textAlign: 'center' }}>
                      {bz.totalPrompts}
                    </strong>
                    <button
                      className="btn-secondary"
                      type="button"
                      disabled={bz.totalPrompts >= bz.maxPrompts}
                      onClick={() =>
                        runAction(() =>
                          postJson('/api/host/config', {
                            buzzerPromptCount: bz.totalPrompts + 1
                          })
                        )
                      }
                    >
                      +
                    </button>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      of {bz.maxPrompts}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="now-label">Right answer</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {[5, 10, 15, 20].map((v) => (
                      <button
                        key={v}
                        className={`btn-secondary ${bz.pts === v ? 'active-seg' : ''}`}
                        type="button"
                        onClick={() =>
                          runAction(() => postJson('/api/host/config', { buzzerPts: v }))
                        }
                      >
                        +{v}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="now-label">Wrong answer</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {[0, 5, 10].map((v) => (
                      <button
                        key={v}
                        className={`btn-secondary ${bz.wrongPenalty === v ? 'active-seg' : ''}`}
                        type="button"
                        onClick={() =>
                          runAction(() =>
                            postJson('/api/host/config', { buzzerWrongPenalty: v })
                          )
                        }
                      >
                        {v === 0 ? '0' : `-${v}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {phase === 'buzzer' ? renderBuzzerJudgeDesk() : null}
          </section>
        ) : null}
      </main>
    </div>
  );
}

export default function HostPage() {
  return (
    <AccessGate>
      <HostContent />
    </AccessGate>
  );
}
