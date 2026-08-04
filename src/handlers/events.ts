import { Client } from "discord.js";

export async function loadEvents(client: Client) {
  for await (const entry of Deno.readDir("./src/events")) {
    if (!entry.name.endsWith(".ts")) {
      continue;
    }

    const eventName = entry.name.replace(".ts", "");

    const module = await import(
      `../events/${entry.name}`
    );

    client.on(eventName, module.default);
  }
}
