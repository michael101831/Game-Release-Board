// Writes public/catalog.json so the Steam list still has games if
// Firestore is unreachable. The reminder job refreshes a newer Steam
// copy in Firestore; this file is the copy shipped with the site.

const fs = require('fs');
const path = require('path');
const { fetchSteamGames } = require('./catalog');

async function main() {
  const games = await fetchSteamGames();
  if (!games.length) throw new Error('Steam returned no upcoming games.');
  const catalog = { source: 'steam', fetchedAt: new Date().toISOString(), games };
  const out = path.join(__dirname, '..', 'public', 'catalog.json');
  fs.writeFileSync(out, JSON.stringify(catalog));
  console.log(`Wrote ${catalog.games.length} ${catalog.source} game(s) to ${out}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
