const HONEYPOT_NAMES = [
  "welcome",
  "general-chat",
  "announcements",
  "rules",
  "verify",
  "nsfw-verify",
  "free-nitro",
  "giveaways",
  "staff-chat",
  "mod-only",
  "admin-lounge",
  "important-info",
  "read-first",
];

export function getRandomChannelName(): string {
  return HONEYPOT_NAMES[Math.floor(Math.random() * HONEYPOT_NAMES.length)];
}
