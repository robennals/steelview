import { initBotId } from 'botid/client/core';

// Routes where the browser must show Vercel BotID it isn't a bot. A route that
// calls isBot() on the server must be listed here, or it refuses everyone.
// BotID's script exists only on Vercel; without it, these requests would fail.
if (location.hostname !== 'localhost') {
  initBotId({ protect: [{ path: '/api/auth/pin/request', method: 'POST' }] });
}
