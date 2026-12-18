import type { LapKind, RacePhase } from './types';

export function phaseLabel(phase: RacePhase): string {
  const map: Record<RacePhase, string> = {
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

export function lapKindLabel(kind: LapKind): string {
  const map: Record<LapKind, string> = {
    words: 'Text',
    picture: 'Picture',
    order: 'Order',
    tf: 'True or False'
  };
  return map[kind] || kind;
}

export function formatDurationMs(ms: number | null | undefined): string {
  if (ms === null || ms === undefined) return '—';
  return `${(ms / 1000).toFixed(2)}s`;
}
