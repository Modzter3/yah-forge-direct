'use strict';
const assert = require('assert');
const fs = require('fs');

const html = fs.readFileSync('public/index.html', 'utf8');
assert.match(html, /function buildSermonStraightTalkBlock\(/);
assert.match(html, /buildSermonStraightTalkBlock\(\)/);
assert.doesNotMatch(html, /MODERN TECH COMPARISONS -- MANDATORY FOR ISRAELITE BROTHER MODE/);
assert.doesNotMatch(html, /MASTER ENGINEER LAYER -- MANDATORY IN ALL SERMONS/);
assert.doesNotMatch(html, /Drop at least 2-3 strong tech comparisons per sermon/);
assert.match(html, /SERMON OUTPUT LOCK/);
assert.match(html, /function buildStreetRevelationNoTechBlock\(/);
assert.match(html, /buildStreetRevelationNoTechBlock\(\)/);
assert.doesNotMatch(html, /Paleo name pictures ARE required/);

// "Use tech to save our people" trope must stay dead — no tech-topic detector,
// no technology kingdom block, no technical-manual / master-engineer sermon layer.
assert.doesNotMatch(html, /buildTechnologyKingdomForgeBlock/);
assert.doesNotMatch(html, /isTechnologyForgeContext/);
assert.doesNotMatch(html, /KINGDOM UNDER BABYLON/);
assert.doesNotMatch(html, /TECHNOLOGY FORGE/);
assert.doesNotMatch(html, /THE BIBLE IS A TECHNICAL MANUAL/);
assert.doesNotMatch(html, /I AM THE MASTER ENGINEER/);
assert.doesNotMatch(html, /TECHNOLOGICAL IMPLEMENTATION/);
assert.doesNotMatch(html, /ARTIFICIAL INTELLIGENCE is MY creation/);
assert.doesNotMatch(html, /AI is your EQUALIZER/);
assert.match(html, /NO SAVE-THE-PEOPLE-WITH-TECH TROPE/);
assert.match(html, /Save\/reach\/wake our people with tech/);
assert.match(html, /no "save\/reach our people with tech" framing/);
console.log('sermon-straight-talk.cjs OK');