import { Message } from "discord.js";

export default (message: Message) => {
  if (message.author.bot) {
    return;
  }
  const ADMIN_ROLE = Deno.env.get("ADMIN_ROLE");
  if (!ADMIN_ROLE) throw new Error("ADMIN_ROLE env var is not set");
  const member = message.member;
  if (!member?.roles.cache.has(ADMIN_ROLE)) return;
};
