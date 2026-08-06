import { Message } from "discord.js";
import { Command } from "../types/command.ts";
import { getGuildConfig, setGuildConfig } from "../utils/db.ts";
import { createHoneypot } from "../utils/createHoneypot.ts";

const command: Command = {
  name: "enable",

  async execute(message: Message) {
    const guild = message.guild;
    if (!guild) {
      await message.reply("This command can only be used in guilds");
      return;
    }
    if ((await getGuildConfig(guild.id)).enabled) return;
    await setGuildConfig(guild.id, {
      enabled: true,
    });
    await createHoneypot(message.client, guild.id);
  },
};

export default command;
