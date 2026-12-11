import { getStore } from "@netlify/blobs";
import { makeApi } from "../lib/core.mjs";

export default async (req) => {
  const handle = makeApi({
    store: getStore({ name: "pitchrunde", consistency: "strong" }),
    botToken: process.env.BOT_TOKEN,
    botLink: process.env.BOT_LINK || "",
    groupChatId: process.env.GROUP_CHAT_ID || "",
    groupThreadId: process.env.GROUP_THREAD_ID || "",
    adminIds: (process.env.ADMIN_TELEGRAM_IDS || "").split(",").map((s) => s.trim()).filter(Boolean),
    anthropicKey: process.env.ANTHROPIC_API_KEY || "",
    resendKey: process.env.RESEND_API_KEY || "",
  });
  return handle(req);
};

export const config = { path: "/api/*" };
