'use client';

import { useEffect, useState } from 'react';
import type { PublicState } from '@/lib/types';

const LIGHT_STEP_MS = 850;

type LightsState = Pick<
  PublicState,
  'phase' | 'lightsLit' | 'lightsStartedAt' | 'serverTime'
> | null;

export function useRaceLights(state: LightsState) {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (state?.phase !== 'lights' || state.lightsStartedAt === null) {
      setElapsedMs(0);
      return;
    }

    const sampledAt = Date.now();
    const elapsedAtSample = Math.max(0, state.serverTime - state.lightsStartedAt);
    setElapsedMs(elapsedAtSample);
    const timer = setInterval(
      () => setElapsedMs(elapsedAtSample + Date.now() - sampledAt),
      50
    );
    return () => clearInterval(timer);
  }, [state?.phase, state?.lightsStartedAt, state?.serverTime]);

  if (!state || state.phase !== 'lights' || state.lightsStartedAt === null) {
    return state?.lightsLit ?? 0;
  }

  return Math.min(5, Math.floor(elapsedMs / LIGHT_STEP_MS));
}
