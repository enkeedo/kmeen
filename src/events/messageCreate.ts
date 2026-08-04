import { Message } from "discord.js";

export default async (message: Message) => {
  if (message.author.bot) {
    return;
  }

  console.log(message.content);
};
