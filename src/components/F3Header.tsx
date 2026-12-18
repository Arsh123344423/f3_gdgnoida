import React from 'react';
import { phaseLabel } from '@/lib/format';
import type { RacePhase } from '@/lib/types';

interface F3HeaderProps {
  subtitle?: string;
  phase?: RacePhase;
  statusTextOverride?: string;
  clockSeconds?: number;
  clockLabelOverride?: string;
  clockTextOverride?: string;
  showClock?: boolean;
  driverCode?: string | null;
  compact?: boolean;
  rightSlot?: React.ReactNode;
}

export function F3Header({
  subtitle,
  phase = 'ready',
  statusTextOverride,
  clockSeconds = 0,
  clockLabelOverride,
  clockTextOverride,
  showClock = false,
  driverCode,
  compact = false,
  rightSlot
}: F3HeaderProps) {
  return (
    <>
      <header className={`f3-header ${compact ? 'compact' : ''}`}>
        <div className="f3-brand">
          <span className="f3-brand-gdg">
            <svg width="26" height="16" viewBox="0 0 26 16" fill="none" aria-hidden="true">
              <path
                d="M9.5 2L3 8L9.5 14"
                stroke="#EA4335"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.5 14L6.2 10.9"
                stroke="#FBBC04"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M16.5 2L23 8L16.5 14"
                stroke="#4285F4"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16.5 14L19.8 10.9"
                stroke="#34A853"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="f3-brand-text">GDG Noida</span>
          </span>
          <span className="f3-divider" />
          <span className="f3-wordmark">
            <svg width="34" height="16" viewBox="0 0 38 18" fill="none" aria-label="F3">
              <path d="M4 2H17L15.6 5.4H7.6L6.6 7.8H13.8L12.5 11H5.3L3.5 16H0L4 2Z" fill="#EA4335" />
              <path
                d="M19.2 2H34.5L33.1 5.2H25.8L29.6 7.6C31.9 8.6 32.8 10.3 32 12.6C31.1 15 28.6 16.4 24.9 16.4C21.8 16.4 19.6 15.3 18.6 13.7L21.6 11.4C22.4 12.6 23.7 13.1 25.4 13.1C27.2 13.1 28.3 12.4 28.6 11.4C28.9 10.4 28.1 9.8 26.2 9.8H23.1L24.2 6.9L28.5 5.2H18.1L19.2 2Z"
                fill="#EA4335"
              />
            </svg>
            {subtitle ? <span className="f3-subtitle">{subtitle}</span> : null}
          </span>
        </div>

        {rightSlot ? (
          rightSlot
        ) : (
          <div className="f3-header-right">
            {driverCode ? <span className="driver-code">{driverCode}</span> : null}
            <div className="status-pill">
              <span className={`status-dot ${phase}`} />
              <span>{statusTextOverride || phaseLabel(phase)}</span>
            </div>
            {showClock ? (
              <div className="clock-readout">
                <span className="clock-label">{clockLabelOverride || 'Race clock'}</span>
                <span className="clock-value">
                  {clockTextOverride !== undefined ? clockTextOverride : clockSeconds.toFixed(1)}
                </span>
              </div>
            ) : null}
          </div>
        )}
      </header>
      <div className="f3-spectrum-rule" />
    </>
  );
}
