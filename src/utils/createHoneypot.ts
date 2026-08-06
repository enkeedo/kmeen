import { getGuildConfig, setGuildConfig } from "./db.ts";
import { getRandomChannelName } from "./names.ts";
import { ChannelType, Client } from "discord.js";

export async function createHoneypot(client: Client, guildId: string) {
  const config = await getGuildConfig(guildId);
  if (!config.enabled) return;

  const guild = await client.guilds.fetch(guildId).catch(() => null);
  if (!guild) return;

  if (config.channelId) {
    const old = await guild.channels.fetch(config.channelId).catch(() => null);
    await old?.delete().catch(() => {});
  }

  const newChannel = await guild.channels.create({
    name: getRandomChannelName(),
    type: ChannelType.GuildText,
    position: 0,
  });
  await newChannel.send(
    "DONT SEND ANY MESSAGE IN HERE OR YOU WILL BE TIMEDOUT THIS IS A HONEYPOT",
  );
  await setGuildConfig(guildId, {
    channelId: newChannel.id,
  });
}
