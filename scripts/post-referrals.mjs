// Posts referral roles added since the previous commit to the Discord channel webhook.
// Usage: node scripts/post-referrals.mjs <old referrals.ts> <new referrals.ts>
// Without DISCORD_WEBHOOK_URL it only prints what it would post.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const load = async (file) => file ? ((await import(pathToFileURL(resolve(file)))).referrals ?? []) : [];
const key = (r) => `${r.url}|${r.role}`;

/** Roles in `next` that were not in `prev`, skipping unfilled TODO links. */
export const added = (prev, next) => {
  const old = new Set(prev.map(key));
  return next.filter((r) => !old.has(key(r)) && !r.url.includes('TODO'));
};

const message = (r) => ({
  embeds: [{
    title: `${r.company} · ${r.role}`,
    url: r.url,
    description: `${r.text}\n\n**Bayaran:** ${r.rate}\n[Lamar di ${r.company}](${r.url})`,
    color: 0xf26636,
    footer: { text: 'Rekomendasi Workelana · link referral' },
  }],
  allowed_mentions: { parse: [] },
});

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [prevFile, nextFile] = process.argv.slice(2);
  const roles = added(await load(prevFile), await load(nextFile));
  const hook = process.env.DISCORD_WEBHOOK_URL;
  for (const r of roles) {
    if (!hook) { console.log('[dry run]', JSON.stringify(message(r))); continue; }
    const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(message(r)) });
    if (!res.ok) throw new Error(`Discord ${res.status}: ${await res.text()}`);
    console.log(`posted ${key(r)}`);
  }
  if (roles.length === 0) console.log('no new referral roles');
}
