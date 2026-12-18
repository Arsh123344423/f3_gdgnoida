import { randomUUID } from 'node:crypto';
import { Redis } from '@upstash/redis';
import {
  advanceTimedTransitions,
  createInitialGameState,
  getGameStateSnapshot,
  setGameStateSnapshot,
  type InternalGameState
} from '@/lib/gameStore';

const STATE_KEY = 'f3:live-race:state:v1';
const LOCK_KEY = 'f3:live-race:lock:v1';
const LOCK_TTL_MS = 15_000;
const LOCK_WAIT_MS = 10_000;
const LOCK_RETRY_MS = 50;

export class SharedGameStateError extends Error {
  status = 503;
}

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url && !token && process.env.NODE_ENV !== 'production') return null;
  if (!url || !token) {
    throw new SharedGameStateError(
      'Shared game state is not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.'
    );
  }
  return { url, token };
}

function getRedis() {
  const config = getRedisConfig();
  return config ? new Redis(config) : null;
}

function isGameState(value: unknown): value is InternalGameState {
  if (typeof value !== 'object' || value === null) return false;
  const state = value as Partial<InternalGameState>;
  return (
    typeof state.phase === 'string' &&
    Array.isArray(state.lapsConfig) &&
    Array.isArray(state.deck) &&
    typeof state.players === 'object' &&
    state.players !== null &&
    Array.isArray(state.playerOrder) &&
    typeof state.buzzer === 'object' &&
    state.buzzer !== null
  );
}

async function loadState(redis: Redis) {
  const stored = await redis.get<unknown>(STATE_KEY);
  if (stored === null) return createInitialGameState();

  const value = typeof stored === 'string' ? JSON.parse(stored) as unknown : stored;
  if (!isGameState(value)) {
    throw new SharedGameStateError('Stored game state is invalid; refusing to overwrite it.');
  }
  return value;
}

async function acquireLock(redis: Redis, token: string) {
  const deadline = Date.now() + LOCK_WAIT_MS;
  while (Date.now() < deadline) {
    const result = await redis.set(LOCK_KEY, token, { nx: true, px: LOCK_TTL_MS });
    if (result === 'OK') return;
    await new Promise((resolve) => setTimeout(resolve, LOCK_RETRY_MS));
  }
  throw new SharedGameStateError('The race is busy processing another update. Please retry.');
}

async function releaseLock(redis: Redis, token: string) {
  await redis.eval(
    "if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end",
    [LOCK_KEY],
    [token]
  );
}

export async function withSharedGameState<T>(action: () => T): Promise<T> {
  const redis = getRedis();
  if (!redis) {
    advanceTimedTransitions();
    return action();
  }

  const token = randomUUID();
  await acquireLock(redis, token);
  try {
    const state = await loadState(redis);
    setGameStateSnapshot(state);
    advanceTimedTransitions();

    const stateBeforeAction = JSON.parse(
      JSON.stringify(getGameStateSnapshot())
    ) as InternalGameState;
    let result: T;
    try {
      result = action();
    } catch (error) {
      setGameStateSnapshot(stateBeforeAction);
      await redis.set(STATE_KEY, stateBeforeAction);
      throw error;
    }

    try {
      await redis.set(STATE_KEY, getGameStateSnapshot());
      return result;
    } catch (error) {
      setGameStateSnapshot(stateBeforeAction);
      throw error;
    }
  } finally {
    await releaseLock(redis, token);
  }
}

export async function readSharedGameState<T>(read: () => T): Promise<T> {
  const redis = getRedis();
  if (!redis) {
    advanceTimedTransitions();
    return read();
  }

  const state = await loadState(redis);
  setGameStateSnapshot(state);
  advanceTimedTransitions();
  return read();
}
