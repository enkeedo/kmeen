import { Message } from "discord.js";
import { Command } from "../types/command.ts";
import { getGuildConfig, setGuildConfig } from "../utils/db.ts";

const command: Command = {
  name: "disable",

  async execute(message: Message) {
    const guild = message.guild;
    if (!guild) {
      await message.reply("This command can only be used in guilds");
      return;
    }
    const guildData = await getGuildConfig(guild.id);
    if (!guildData.enabled) return;
    await setGuildConfig(guild.id, {
      enabled: false,
    });

    if (guildData.channelId) {
      const old = await guild.channels.fetch(guildData.channelId).catch(() =>
        null
      );
      await old?.delete().catch(() => {});
    }
  },
};

export default command;
