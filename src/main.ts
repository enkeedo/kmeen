import "dotenv/config";

import { Client, GatewayIntentBits } from "discord.js";

import { loadCommands } from "./handlers/commands.ts";
import { loadEvents } from "./handlers/events.ts";
import { getAllEnabledGuilds } from "./utils/db.ts";
import { createHoneypot } from "./utils/createHoneypot.ts";
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const commands = await loadCommands();

client.on("messageCreate", async (message) => {
  if (message.author.bot) {
    return;
  }

  const prefix = "!";

  if (!message.content.startsWith(prefix)) {
    return;
  }

  const args = message.content
    .slice(prefix.length)
    .trim()
    .split(/\s+/);

  const commandName = args.shift()?.toLowerCase();

  if (!commandName) {
    return;
  }

  const command = commands.get(commandName);

  if (!command) {
    return;
  }

  await command.execute(message, args);
});

await loadEvents(client);
Deno.cron("recreate honeypots", "0 0 * * *", async () => {
  const guildIds = await getAllEnabledGuilds();
  for (const guildId of guildIds) {
    await createHoneypot(client, guildId);
  }
});
await client.login(Deno.env.get("DISCORD_TOKEN"));
