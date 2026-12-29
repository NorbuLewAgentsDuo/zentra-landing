import { handleFaqChat } from '@/lib/faq-chat-handler.mjs';

export async function POST(req) {
  return handleFaqChat(req);
}
