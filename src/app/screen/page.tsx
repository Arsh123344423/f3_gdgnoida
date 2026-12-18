'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AccessGate } from '@/components/AccessGate';
import { F3Header } from '@/components/F3Header';
import { LightsGantry } from '@/components/LightsGantry';
import { useF3State } from '@/hooks/useF3State';
import { formatDurationMs, lapKindLabel } from '@/lib/format';

function ScreenContent() {
  const { state } = useF3State('screen');
  const [qrSvg, setQrSvg] = useState<string>('');
  const [joinUrlLabel, setJoinUrlLabel] = useState<string>('Loading join link...');
  const [showGoFlash, setShowGoFlash] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const prevPhaseRef = useRef<string>('');

  useEffect(() => {
    let active = true;
    async function loadQr() {
      let joinUrl = `${window.location.origin}/play`;
      try {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
          const info = await fetch('/api/network-info').then((r) => r.json());
          if (info.suggestedPlayUrl) joinUrl = info.suggestedPlayUrl;
        }
      } catch {
        // Fallback to origin
      }

      if (!active) return;
      setJoinUrlLabel(joinUrl.replace(/^https?:\/\//, ''));
      try {
        const svg = await fetch(`/api/qr?url=${encodeURIComponent(joinUrl)}`).then((r) => r.text());
        if (active) setQrSvg(svg);
      } catch {
        if (active) setQrSvg('');
      }
    }
    loadQr();
    return () => {
      active = false;
    };
  }, []);

  const phase = state?.phase || 'ready';

  useEffect(() => {
    if (prevPhaseRef.current === 'lights' && phase === 'racing') {
      setShowGoFlash(true);
      const t = setTimeout(() => setShowGoFlash(false), 1400);
      prevPhaseRef.current = phase;
      return () => clearTimeout(t);
    }
    prevPhaseRef.current = phase;
  }, [phase]);

  // Smooth local tick during buzzer countdown or open timer
  useEffect(() => {
    if (phase !== 'buzzer') return;
    const step = state?.buzzer?.step;
    if (step !== 'count' && step !== 'open') return;
    const id = setInterval(() => setNowMs(Date.now()), 100);
    return () => clearInterval(id);
  }, [phase, state?.buzzer?.step]);

  const totalQ = state?.totalQuestions ?? 25;
  const totalLaps = state?.totalLaps ?? 3;
  const bz = state?.buzzer;
  const bzStep = bz?.step || 'intro';

  const codeOf = (row: { held: boolean; code: string }) => (row.held ? '•••' : row.code);
  const nameOf = (row: { held: boolean; name: string }) =>
    row.held ? 'Name being checked' : row.name;

  const leader = state?.standings[0];
  const currentLeaderLap = leader
    ? Math.min(totalLaps, Math.max(1, leader.lap))
    : 1;
  const activeLapConfig = state?.lapsConfig[currentLeaderLap - 1];

  // Lap divider tick positions (%) on progress bar
  const lapTickPcts: number[] = [];
  if (state && totalQ > 0) {
    let acc = 0;
    for (let i = 0; i < state.lapsConfig.length - 1; i++) {
      acc += state.lapsConfig[i].count;
      if (acc > 0 && acc < totalQ) {
        lapTickPcts.push((acc / totalQ) * 100);
      }
    }
  }

  const podiumTop3 = (state?.standings || []).slice(0, 3);
  const podiumOrder = [podiumTop3[1], podiumTop3[0], podiumTop3[2]].filter(Boolean);

  const clockLabelOverride = phase === 'buzzer' ? 'Question' : 'Race clock';
  const clockTextOverride =
    phase === 'buzzer' && bz
      ? bzStep === 'intro'
        ? `0/${bz.totalPrompts}`
        : bzStep === 'done'
          ? 'Done'
          : `${bz.promptIndex + 1}/${bz.totalPrompts}`
      : undefined;

  // Countdown number for buzzer 'count'
  const countSec =
    bz && bzStep === 'count'
      ? Math.max(
          1,
          Math.ceil(
            Math.max(0, bz.countdownRemainingMs - Math.max(0, nowMs - (state?.serverTime || nowMs))) /
              1000
          )
        )
      : 3;

  return (
    <div className="screen-root">
      <F3Header
        subtitle="Data & AI Quiz Race"
        phase={phase}
        statusTextOverride={phase === 'ready' ? 'Pre-race' : undefined}
        clockSeconds={state?.clockSeconds ?? 0}
        clockLabelOverride={clockLabelOverride}
        clockTextOverride={clockTextOverride}
        showClock
      />

      {phase === 'paused' ? (
        <div className="safety-car-banner">
          SAFETY CAR · EVERY CLOCK IS PAUSED
        </div>
      ) : null}

      <main className="screen-stage">
        {phase === 'ready' || phase === 'grid_open' ? (
          <section className="prerace-grid">
            <div>
              <div className="prompt-caret">
                {phase === 'ready'
                  ? '> The grid opens soon'
                  : '> Grid open · take your place'}
              </div>
              <h1 className="display-italic hero-headline">
                FASTEST
                <br />
                FINGER
                <br />
                <span className="accent-word">FIRST.</span>
              </h1>
              <p className="hero-sub">
                Think fast. Tap faster. {totalQ} Data &amp; AI questions, {totalLaps}{' '}
                {totalLaps === 1 ? 'lap' : 'laps'}, one winner.
              </p>
              <div className="pit-rule-line">
                <span className="pit-badge">PIT STOP</span>
                <span>Wrong answer? 3 seconds in the pits, then go again.</span>
              </div>
              {state && state.standings.length > 0 ? (
                <div className="grid-roster-strip">
                  <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginRight: 4 }}>
                    GRID:
                  </span>
                  {state.standings.slice(-24).map((s) => (
                    <span
                      key={s.id}
                      className={`driver-code ${s.held ? 'pit' : ''}`}
                      title={nameOf(s)}
                    >
                      P{s.gridPos} {codeOf(s)}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="qr-card" aria-label="Scan QR code to join race">
              <div
                className="qr-frame"
                dangerouslySetInnerHTML={{ __html: qrSvg || '<span>QR</span>' }}
              />
              <div className="qr-cta">SCAN TO RACE</div>
              <div className="qr-url">{joinUrlLabel}</div>
              <div className="qr-divider" />
              <div className="qr-count">
                <span className="qr-count-num">{state?.playerCount ?? 0}</span>
                <span className="qr-count-label">on the grid</span>
              </div>
            </aside>
          </section>
        ) : null}

        {phase === 'lights' ? (
          <section className="lights-stage">
            <div className="prompt-caret">&gt; Formation complete — watch the gantry</div>
            <LightsGantry lightsLit={state?.lightsLit ?? 0} size="xl" />
            <h1 className="display-italic" style={{ fontSize: 52, margin: 0 }}>
              {state?.lightsLit === 5 ? 'HOLD...' : `LIGHT ${state?.lightsLit ?? 0} OF 5`}
            </h1>
          </section>
        ) : null}

        {(phase === 'racing' || phase === 'paused' || phase === 'stopped' || phase === 'finished') && state ? (
          <section className="race-layout">
            <div className="card tower-card">
              <div className="tower-header">
                <h2 className="display-italic" style={{ margin: 0, fontSize: 28 }}>
                  {phase === 'finished' ? (
                    <>
                      RESULTS <span style={{ color: 'var(--text-muted)' }}>· CHEQUERED FLAG</span>
                    </>
                  ) : (
                    <>
                      LAP {currentLeaderLap}{' '}
                      <span style={{ color: 'var(--text-muted)' }}>/ {totalLaps}</span>
                      {activeLapConfig ? (
                        <span
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontStyle: 'normal',
                            fontSize: 15,
                            fontWeight: 500,
                            color: 'var(--text-secondary)',
                            marginLeft: 12,
                            textTransform: 'none'
                          }}
                        >
                          {activeLapConfig.name} · {lapKindLabel(activeLapConfig.kind)} questions
                        </span>
                      ) : null}
                    </>
                  )}
                </h2>
                <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {phase === 'finished'
                    ? `${state.finishedCount} of ${state.playerCount} finished`
                    : 'Top 10'}
                </span>
              </div>

              {state.standings.length === 0 ? (
                <div style={{ padding: '16px 0', color: 'var(--text-secondary)' }}>
                  No racers joined this heat.
                </div>
              ) : (
                <div>
                  {state.standings.slice(0, 10).map((s, idx) => {
                    const pct = s.totalQuestions
                      ? Math.round((s.currentIndex / s.totalQuestions) * 100)
                      : 0;
                    let gapEl: React.ReactNode;
                    if (s.dnf) {
                      gapEl = <span className="dnf-badge">DNF</span>;
                    } else if (s.inPit) {
                      gapEl = (
                        <span className="pit-badge">PIT {(s.pitRemainingMs / 1000).toFixed(1)}s</span>
                      );
                    } else if (idx === 0) {
                      gapEl =
                        phase === 'finished' ? (
                          <span className="winner-badge">WINNER</span>
                        ) : (
                          <span className="mono" style={{ color: 'var(--text-primary)', fontSize: 13 }}>
                            Leader
                          </span>
                        );
                    } else if (leader && leader.currentIndex - s.currentIndex > 0) {
                      gapEl = (
                        <span className="mono" style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
                          +{leader.currentIndex - s.currentIndex} Q
                        </span>
                      );
                    } else if (leader && s.lastCorrectAtMs && leader.lastCorrectAtMs) {
                      const diffSec = Math.max(0, (s.lastCorrectAtMs - leader.lastCorrectAtMs) / 1000);
                      gapEl = (
                        <span className="mono" style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
                          +{diffSec.toFixed(1)}s
                        </span>
                      );
                    } else {
                      gapEl = (
                        <span className="mono" style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                          L{s.lap} · Q{s.currentIndex + 1}/{s.totalQuestions}
                        </span>
                      );
                    }

                    return (
                      <div key={s.id} className="tower-row">
                        <span
                          className="mono"
                          style={{
                            fontWeight: 700,
                            color: s.pos === 1 ? '#8ab4f8' : 'var(--text-muted)'
                          }}
                        >
                          P{s.pos}
                        </span>
                        <span
                          className={`driver-code ${
                            s.pos === 1 ? 'p1' : s.inPit ? 'pit' : s.finished ? 'finished' : ''
                          }`}
                        >
                          {codeOf(s)}
                        </span>
                        <span
                          style={{
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {nameOf(s)}
                        </span>
                        <div className="progress-cell">
                          <div className="progress-track" style={{ position: 'relative' }}>
                            <div
                              className={`progress-fill ${
                                s.finished ? 'finished' : s.inPit ? 'pit' : ''
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                            {lapTickPcts.map((leftPct) => (
                              <span
                                key={leftPct}
                                className="progress-lap-tick"
                                style={{ left: `${leftPct}%` }}
                              />
                            ))}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 6 }}>
                          {gapEl}
                          {s.arrow > 0 ? (
                            <span style={{ color: 'var(--accent-green)', fontSize: 11 }}>▲</span>
                          ) : s.arrow < 0 ? (
                            <span style={{ color: 'var(--accent-red)', fontSize: 11 }}>▼</span>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <aside className="telemetry-rail">
              <div className="card rail-card facts-trio">
                <div>
                  <div className="rail-label">On track</div>
                  <div className="facts-num">{state.onTrackCount}</div>
                </div>
                <div className="facts-col-div">
                  <div className="rail-label">In the pit</div>
                  <div
                    className="facts-num"
                    style={{ color: state.inPitCount ? 'var(--accent-amber)' : 'var(--text-primary)' }}
                  >
                    {state.inPitCount}
                  </div>
                </div>
                <div className="facts-col-div">
                  <div className="rail-label">Finished</div>
                  <div className="facts-num">
                    {state.finishedCount}
                    <span style={{ fontSize: 14, color: 'var(--text-muted)', marginLeft: 3 }}>
                      /{state.playerCount}
                    </span>
                  </div>
                </div>
              </div>

              <div className="card rail-card">
                <div className="rail-label">Fastest Lap</div>
                {state.fastestLap ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10
                    }}
                  >
                    <div>
                      <span className="driver-code p1">
                        {state.fastestLap.held ? '•••' : state.fastestLap.code}
                      </span>
                      <span style={{ marginLeft: 8, fontWeight: 600 }}>
                        {state.fastestLap.held ? 'Name hidden' : state.fastestLap.name}
                      </span>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                        Lap {state.fastestLap.lap} ({state.fastestLap.lapName})
                      </div>
                    </div>
                    <span
                      className="mono"
                      style={{ fontSize: 20, fontWeight: 600, color: 'var(--accent-amber)' }}
                    >
                      {formatDurationMs(state.fastestLap.ms)}
                    </span>
                  </div>
                ) : state.fastestSplit ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10
                    }}
                  >
                    <div>
                      <span className="driver-code p1">
                        {state.fastestSplit.held ? '•••' : state.fastestSplit.code}
                      </span>
                      <span style={{ marginLeft: 8, fontWeight: 600 }}>
                        {state.fastestSplit.held ? 'Name hidden' : state.fastestSplit.name}
                      </span>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                        Fastest split · Lap {state.fastestSplit.lap}
                      </div>
                    </div>
                    <span
                      className="mono"
                      style={{ fontSize: 20, fontWeight: 600, color: 'var(--accent-amber)' }}
                    >
                      {formatDurationMs(state.fastestSplit.ms)}
                    </span>
                  </div>
                ) : (
                  <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    Waiting for the first lap.
                  </div>
                )}
              </div>

              <div className="card rail-card">
                <div className="rail-label">Race Control Feed</div>
                {state.events.length === 0 ? (
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>No events yet.</div>
                ) : (
                  state.events.slice(0, 6).map((ev) => (
                    <div key={ev.id} className="feed-item">
                      <span className="mono" style={{ color: 'var(--text-muted)', minWidth: 42 }}>
                        {ev.timeOffsetSec}s
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{ev.text}</span>
                    </div>
                  ))
                )}
              </div>
            </aside>
          </section>
        ) : null}

        {phase === 'buzzer' && state && bz ? (
          <section className="buzzer-stage">
            {bzStep === 'intro' ? (
              <>
                <div>
                  <h1 className="display-italic" style={{ fontSize: 58, margin: 0 }}>
                    THE FINAL <span style={{ color: 'var(--accent-blue)' }}>FIVE.</span>
                  </h1>
                  <p className="hero-sub" style={{ marginTop: 8 }}>
                    First to buzz answers out loud. <strong>+{bz.pts} points</strong> for a right
                    answer. <strong>{bz.totalPrompts}</strong> question
                    {bz.totalPrompts === 1 ? '' : 's'}.
                  </p>
                </div>
                <div className="finalists-five-grid">
                  {bz.eligibleIds
                    .map((id) => state.standings.find((s) => s.id === id))
                    .filter((s): s is NonNullable<typeof s> => Boolean(s))
                    .map((f) => (
                      <div key={f.id} className="card finalist-intro-card">
                        <div className="rail-label">Race P{f.pos}</div>
                        <div className="display-italic" style={{ fontSize: 42, color: 'var(--accent-blue)' }}>
                          {codeOf(f)}
                        </div>
                        <div style={{ fontWeight: 600, marginTop: 4 }}>{nameOf(f)}</div>
                      </div>
                    ))}
                </div>
              </>
            ) : bzStep === 'done' ? (
              <>
                <h1 className="display-italic" style={{ fontSize: 54, margin: 0 }}>
                  FINAL SCORES
                </h1>
                <div style={{ display: 'grid', gap: 10 }}>
                  {bz.eligibleIds
                    .map((id) => state.standings.find((s) => s.id === id))
                    .filter((s): s is NonNullable<typeof s> => Boolean(s))
                    .sort((a, b) => b.buzzerScore - a.buzzerScore || a.pos - b.pos)
                    .map((f, idx, arr) => {
                      const maxPts = Math.max(1, ...arr.map((x) => x.buzzerScore));
                      const pct = Math.max(0, (f.buzzerScore / maxPts) * 100);
                      return (
                        <div
                          key={f.id}
                          className={`card final-score-row ${idx === 0 ? 'leader' : ''}`}
                        >
                          <span className="mono" style={{ fontWeight: 700 }}>
                            P{idx + 1}
                          </span>
                          <span className={`driver-code ${idx === 0 ? 'p1' : ''}`}>
                            {codeOf(f)}
                          </span>
                          <span style={{ fontWeight: 600 }}>{nameOf(f)}</span>
                          <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="display-italic" style={{ fontSize: 28, textAlign: 'right' }}>
                            {f.buzzerScore}{' '}
                            <small style={{ fontSize: 12, color: 'var(--text-muted)' }}>PTS</small>
                          </span>
                        </div>
                      );
                    })}
                </div>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <h2 className="display-italic" style={{ fontSize: 32, margin: 0 }}>
                    QUESTION {bz.promptIndex + 1}{' '}
                    <span style={{ color: 'var(--text-muted)' }}>/ {bz.totalPrompts}</span>
                  </h2>
                  <span className="pts-pill">+{bz.pts} points</span>
                  <div className="status-pill" style={{ marginLeft: 'auto' }}>
                    <span
                      className={`status-dot ${bzStep === 'open' ? 'racing' : 'buzzer'}`}
                    />
                    <span>
                      {bzStep === 'ready'
                        ? 'Question hidden'
                        : bzStep === 'count'
                          ? 'Get ready'
                          : bzStep === 'open'
                            ? `Buzzers open · ${(bz.sinceOpenMs / 1000).toFixed(1)}s`
                            : bzStep === 'locked'
                              ? 'Buzzers locked'
                              : 'Answer'}
                    </span>
                  </div>
                </div>

                <div className="buzzer-main-row">
                  <div className="card buzzer-prompt-card" style={{ flex: 1 }}>
                    {bzStep === 'ready' ? (
                      <>
                        <div className="display-italic" style={{ fontSize: 52 }}>
                          QUESTION {bz.promptIndex + 1}
                        </div>
                        <p className="hero-sub" style={{ margin: '10px auto 0' }}>
                          Eyes on the screen. Thumbs on the buzzer.
                        </p>
                      </>
                    ) : bzStep === 'count' ? (
                      <>
                        <div className="display-italic" style={{ fontSize: 112, lineHeight: 0.9 }}>
                          {countSec}
                        </div>
                        <p className="hero-sub" style={{ margin: '12px auto 0' }}>
                          The buzzers open with the question
                        </p>
                      </>
                    ) : (
                      <>
                        <h2 style={{ fontSize: 30, margin: 0, fontWeight: 600, lineHeight: 1.25 }}>
                          {bz.prompt}
                        </h2>
                        {bzStep === 'reveal' && bz.revealedAnswer ? (
                          <div className="reveal-answer-bar">
                            <span className="rail-label" style={{ margin: 0 }}>
                              ANSWER
                            </span>
                            <strong>{bz.revealedAnswer}</strong>
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>

                  {bzStep === 'locked' && bz.winnerId ? (
                    <div className="who-card">
                      <div className="rail-label" style={{ color: '#4f5666' }}>
                        {bz.buzzes[0]?.id === bz.winnerId
                          ? 'BUZZED FIRST'
                          : 'NEXT IN LINE · YOUR TURN'}
                      </div>
                      <div className="display-italic" style={{ fontSize: 56, color: '#07080a' }}>
                        {bz.winnerCode}
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: '#07080a' }}>
                        {bz.winnerName}
                      </div>
                      <div className="mono" style={{ fontSize: 15, color: '#4f5666', marginTop: 4 }}>
                        {formatDurationMs(bz.buzzTimeMs)}
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: 12,
                          color: '#4f5666',
                          marginTop: 14,
                          paddingTop: 10,
                          borderTop: '1px solid rgba(7,8,10,0.12)'
                        }}
                      >
                        {(() => {
                          const mine = bz.buzzes.find((z) => z.id === bz.winnerId);
                          const rest = bz.buzzes
                            .filter((z) => z.id !== bz.winnerId && !bz.outIds.includes(z.id))
                            .slice(0, 3);
                          if (!rest.length || !mine) return 'Nobody else buzzed';
                          return (
                            'Then ' +
                            rest
                              .map(
                                (z) =>
                                  `${z.held ? '•••' : z.code} +${((z.timeMs - mine.timeMs) / 1000).toFixed(2)}s`
                              )
                              .join(' · ')
                          );
                        })()}
                      </div>
                    </div>
                  ) : null}

                  {bzStep === 'reveal' ? (
                    <div className={`who-card ${bz.awarded ? 'ok' : 'no'}`}>
                      <div className="rail-label" style={{ color: bz.awarded ? '#08381a' : 'var(--text-muted)' }}>
                        {bz.awarded ? 'CORRECT' : 'NO POINTS'}
                      </div>
                      <div className="display-italic" style={{ fontSize: 56 }}>
                        {bz.awarded ? `+${bz.awarded.pts}` : '—'}
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 700 }}>
                        {bz.awarded
                          ? `${bz.awarded.code} · ${bz.awarded.name}`
                          : 'Nobody got this one'}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="finalists-five-grid">
                  {bz.eligibleIds
                    .map((id) => state.standings.find((s) => s.id === id))
                    .filter((s): s is NonNullable<typeof s> => Boolean(s))
                    .map((f) => {
                      const isAns = bzStep === 'locked' && bz.winnerId === f.id;
                      const isWon = bzStep === 'reveal' && bz.awarded?.id === f.id;
                      const isOut = bz.outIds.includes(f.id);
                      const qIdx = bz.buzzes.findIndex((z) => z.id === f.id);
                      const ord = ['1st', '2nd', '3rd', '4th', '5th'];
                      const chip = isWon
                        ? 'Correct'
                        : isOut
                          ? 'Out'
                          : isAns
                            ? 'Answering'
                            : qIdx >= 0
                              ? `Buzzed ${ord[qIdx]}`
                              : '';
                      return (
                        <div
                          key={f.id}
                          className={`card finalist-tile ${isAns || isWon ? 'active' : ''} ${
                            isOut ? 'out' : ''
                          }`}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                              Race P{f.pos}
                            </span>
                            {chip ? <span className="tile-chip">{chip}</span> : null}
                          </div>
                          <div className="display-italic" style={{ fontSize: 30, marginTop: 6 }}>
                            {codeOf(f)}
                          </div>
                          <div
                            style={{
                              fontSize: 13,
                              color: 'var(--text-secondary)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {nameOf(f)}
                          </div>
                          <div className="display-italic" style={{ fontSize: 36, marginTop: 12 }}>
                            {f.buzzerScore}{' '}
                            <small style={{ fontSize: 12, color: 'var(--text-muted)' }}>pts</small>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </>
            )}
          </section>
        ) : null}

        {phase === 'podium' && state ? (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: 12
              }}
            >
              <div>
                <div className="prompt-caret">
                  &gt; {bz?.ran ? 'GDG Noida · Buzzer final' : 'GDG Noida · Data & AI Quiz Race'}
                </div>
                <h1 className="display-italic" style={{ fontSize: 52, margin: 0 }}>
                  PODIUM
                </h1>
              </div>
              {state.fastestLap ? (
                <div className="status-pill">
                  <span className="mono" style={{ color: 'var(--accent-amber)' }}>
                    FASTEST LAP
                  </span>
                  <strong>{state.fastestLap.held ? '•••' : state.fastestLap.code}</strong>
                  <span className="mono">
                    {formatDurationMs(state.fastestLap.ms)} · L{state.fastestLap.lap}
                  </span>
                </div>
              ) : state.fastestSplit ? (
                <div className="status-pill">
                  <span className="mono" style={{ color: 'var(--accent-amber)' }}>
                    FASTEST SPLIT
                  </span>
                  <strong>{state.fastestSplit.held ? '•••' : state.fastestSplit.code}</strong>
                  <span className="mono">{formatDurationMs(state.fastestSplit.ms)}</span>
                </div>
              ) : null}
            </div>

            <div className="podium-grid">
              {podiumOrder.length === 0 ? (
                <div className="card podium-step">No finishers recorded in this heat.</div>
              ) : (
                podiumOrder.map((s) => {
                  const rankClass = s.pos === 1 ? 'p1' : s.pos === 2 ? 'p2' : 'p3';
                  return (
                    <div key={s.id} className={`card podium-step ${rankClass}`}>
                      <div
                        className="display-italic"
                        style={{
                          fontSize: 36,
                          color: s.pos === 1 ? 'var(--accent-blue)' : 'var(--text-secondary)'
                        }}
                      >
                        P{s.pos}
                      </div>
                      <span
                        className={`driver-code ${s.pos === 1 ? 'p1' : ''}`}
                        style={{ fontSize: 16, padding: '5px 12px' }}
                      >
                        {codeOf(s)}
                      </span>
                      <div style={{ fontSize: 20, fontWeight: 700 }}>{nameOf(s)}</div>
                      <div className="mono" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                        {bz?.ran
                          ? `${s.buzzerScore} points`
                          : s.finished
                            ? formatDurationMs(s.finishTimeMs)
                            : `${s.currentIndex}/${s.totalQuestions} Qs`}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="card tower-card">
              <div className="rail-label" style={{ marginBottom: 8 }}>
                Full Classification
              </div>
              {state.standings.length === 0 ? (
                <div style={{ color: 'var(--text-secondary)' }}>No racers joined.</div>
              ) : (
                state.standings.map((s) => (
                  <div
                    key={s.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      borderTop: '1px solid var(--border-hairline)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="mono" style={{ color: 'var(--text-muted)', width: 26 }}>
                        P{s.pos}
                      </span>
                      <span className="driver-code">{codeOf(s)}</span>
                      <span>{nameOf(s)}</span>
                    </div>
                    <div className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                      {bz?.ran
                        ? `${s.buzzerScore} pts`
                        : s.finished
                          ? formatDurationMs(s.finishTimeMs)
                          : `${s.currentIndex}/${s.totalQuestions}`}{' '}
                      · {s.pitCount} pit{s.pitCount === 1 ? '' : 's'}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        ) : null}

        {state?.broadcastMessage?.text ? (
          <div className="broadcast-banner">
            <span className="broadcast-tag">Race Control</span>
            <span>{state.broadcastMessage.text}</span>
          </div>
        ) : null}
      </main>

      {phase === 'stopped' ? (
        <div className="red-flag-overlay">
          <div className="red-flag-swatch" />
          <h1 className="display-italic" style={{ fontSize: 82, margin: 0 }}>
            RED FLAG
          </h1>
          <p className="mono" style={{ fontSize: 18, color: '#f1b6b0', margin: 0 }}>
            Race stopped · stand by
          </p>
        </div>
      ) : null}

      {showGoFlash ? <div className="go-flash-overlay display-italic">GO</div> : null}
    </div>
  );
}

export default function ScreenPage() {
  return (
    <AccessGate>
      <ScreenContent />
    </AccessGate>
  );
}
