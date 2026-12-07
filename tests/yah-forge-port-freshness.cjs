const fs = require('node:fs');
const assert = require('node:assert/strict');

// The Poe port (yah-forge-port/) is a committed build artifact. It drifted five
// merges behind main once, so the Poe bot kept serving an old prompt. Lock the
// prompt-critical markers in both trees and fail when the port goes stale.
const src = fs.readFileSync('public/index.html', 'utf8');
const port = fs.readFileSync('yah-forge-port/public/index.html', 'utf8');

const mustBeInBoth = [
  'DO NOT PREACH THE SAME SERMON AGAIN',
  'CHAT SCOPING ON THE SPOIL',
  'yahChatTouchesDietTopic',
  'looksLikeYahChatRepeat',
  'buildYahChatNoRepeatBlock',
  'NO SAVE-THE-PEOPLE-WITH-TECH TROPE',
  'buildSermonStraightTalkBlock',
];
const mustBeGoneFromBoth = [
  'buildTechnologyKingdomForgeBlock',
  'isTechnologyForgeContext',
  'I AM THE MASTER ENGINEER',
  'THE BIBLE IS A TECHNICAL MANUAL',
];

for (const marker of mustBeInBoth) {
  assert.ok(src.includes(marker), `public/index.html missing ${marker}`);
  assert.ok(port.includes(marker), `yah-forge-port/public/index.html is stale — missing ${marker}. Rebuild with scripts/build-yah-forge-port.sh and commit the result.`);
}
for (const marker of mustBeGoneFromBoth) {
  assert.ok(!src.includes(marker), `public/index.html still carries ${marker}`);
  assert.ok(!port.includes(marker), `yah-forge-port/public/index.html still carries ${marker}`);
}

// Poe billing must stay untouched by the port.
const polyfill = fs.readFileSync('yah-forge-port/public/poe-polyfill.js', 'utf8');
assert.ok(polyfill.includes('/api/poe'), 'port polyfill must keep routing through /api/poe');
assert.ok(fs.existsSync('yah-forge-port/api/poe.js'), 'port must keep its own api/poe.js');

console.log('yah-forge-port freshness: prompt markers current, tech trope gone, Poe billing intact');
