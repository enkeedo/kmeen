import { Message } from "discord.js";
import { Command } from "../types/command.ts";

const command: Command = {
  name: "ping",

  async execute(message: Message) {
    await message.reply("Pong!");
  },
};

export default command;
