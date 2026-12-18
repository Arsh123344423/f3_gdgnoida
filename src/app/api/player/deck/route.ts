import { NextRequest } from 'next/server';
import {
  buildPlayerQuestionDeck,
  buildPlayerQuestionFeedback
} from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';
import { readSharedGameState } from '@/lib/sharedGameState';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const playerId = request.nextUrl.searchParams.get('playerId');
    if (!playerId) {
      return jsonNoStore({ error: 'Player session is required.' }, 400);
    }
    const deck = await readSharedGameState(() => ({
      questions: buildPlayerQuestionDeck(playerId),
      questionFeedback: buildPlayerQuestionFeedback(playerId)
    }));
    return jsonNoStore(deck);
  } catch (error) {
    return handleRouteError(error);
  }
}
