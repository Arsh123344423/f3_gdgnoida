'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { PublicState } from '@/lib/types';

const MIN_STATE_REFRESH_INTERVAL_MS = 3000;

export async function postJson<T = PublicState>(url: string, body: unknown = {}): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export function useF3State(role: 'host' | 'screen' | 'player' | 'public', playerId?: string | null) {
  const [state, setStateRaw] = useState<PublicState | null>(null);

  // Always holds the CURRENT player id, so in-flight requests can tell if it changed.
  const playerIdRef = useRef<string | null>(playerId ?? null);
  playerIdRef.current = playerId ?? null;

  const inFlightRef = useRef(false);
  const dirtyRef = useRef(false); // a refresh was requested while one was running
  const pendingForceRef = useRef(false);
  const lastRefreshAtRef = useRef(0);
  const seqRef = useRef(0); // sequence number of the latest request started
  const appliedRef = useRef(0); // sequence number of the newest state we have applied

  const refresh = useCallback(async (force = false) => {
    if (inFlightRef.current) {
      dirtyRef.current = true; // run once more when the current request finishes
      pendingForceRef.current ||= force;
      return;
    }
    if (
      !force &&
      Date.now() - lastRefreshAtRef.current < MIN_STATE_REFRESH_INTERVAL_MS
    ) {
      return;
    }

    inFlightRef.current = true;
    try {
      do {
        dirtyRef.current = false;
        force ||= pendingForceRef.current;
        pendingForceRef.current = false;
        if (
          !force &&
          Date.now() - lastRefreshAtRef.current < MIN_STATE_REFRESH_INTERVAL_MS
        ) {
          break;
        }
        force = false;
        lastRefreshAtRef.current = Date.now();

        const pid = playerIdRef.current;
        const seq = ++seqRef.current;
        try {
          const qs = new URLSearchParams({ role });
          if (pid) qs.set('playerId', pid);
          const res = await fetch(`/api/state?${qs.toString()}`, { cache: 'no-store' });
          if (res.ok) {
            const data = (await res.json()) as PublicState;
            // Drop the response if a newer state was applied meanwhile (e.g. from a
            // join/answer response) or if the player id changed while it was in flight.
            if (seq > appliedRef.current && playerIdRef.current === pid) {
              appliedRef.current = seq;
              setStateRaw(data);
            } else {
              dirtyRef.current = true; // fetch again with the up-to-date id
            }
          }
        } catch {
          // Ignore transient network errors; the next poll recovers
        }
      } while (dirtyRef.current);
    } finally {
      inFlightRef.current = false;
    }
  }, [role]);

  // Use this for state returned by POST responses (join, answer, buzzer).
  // It marks everything requested so far as stale, so an older poll can't overwrite it.
  const setState = useCallback((next: PublicState) => {
    lastRefreshAtRef.current = Date.now();
    appliedRef.current = seqRef.current;
    setStateRaw(next);
  }, []);

  useEffect(() => {
    refresh(true);
    const timer = setInterval(() => {
      refresh();
    }, MIN_STATE_REFRESH_INTERVAL_MS);

    let es: EventSource | null = null;
    if (typeof EventSource !== 'undefined') {
      es = new EventSource('/api/events');
      es.addEventListener('tick', () => {
        refresh();
      });
    }

    return () => {
      clearInterval(timer);
      if (es) es.close();
    };
  }, [refresh, playerId]); // playerId changes bypass the regular polling interval

  return { state, setState, refresh };
}