import { Collection } from "discord.js";
import { Command } from "../types/command.ts";

export async function loadCommands() {
  const commands = new Collection<string, Command>();

  for await (const entry of Deno.readDir("./src/commands")) {
    if (!entry.name.endsWith(".ts")) {
      continue;
    }

    const module = await import(
      `../commands/${entry.name}`
    );

    commands.set(module.default.name, module.default);
  }

  return commands;
}
