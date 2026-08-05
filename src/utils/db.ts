const kv = await Deno.openKv();

export interface GuildConfig {
  enabled: boolean;
  channelId: string | null;
}

const DEFAULT_CONFIG: GuildConfig = {
  enabled: false,
  channelId: null,
};

export async function getGuildConfig(guildId: string): Promise<GuildConfig> {
  const res = await kv.get<GuildConfig>(["guilds", guildId]);
  return res.value ?? DEFAULT_CONFIG;
}

export async function setGuildConfig(
  guildId: string,
  config: Partial<GuildConfig>,
) {
  const current = await getGuildConfig(guildId);
  const updated = { ...current, ...config };
  await kv.set(["guilds", guildId], updated);
  return updated;
}

export async function getAllEnabledGuilds(): Promise<string[]> {
  const guildIds: string[] = [];
  for await (const entry of kv.list<GuildConfig>({ prefix: ["guilds"] })) {
    if (entry.value.enabled) {
      guildIds.push(entry.key[1] as string);
    }
  }
  return guildIds;
}
