import { checkBotId } from 'botid/server';

/**
 * Whether Vercel BotID says the current request comes from a bot. If the check
 * itself fails, the answer is no: a BotID outage shouldn't lock everyone out,
 * and the limits on PIN emails still apply.
 */
export async function isBot(): Promise<boolean> {
  try {
    return (await checkBotId()).isBot;
  } catch (error) {
    console.error('BotID check failed', error);
    return false;
  }
}
