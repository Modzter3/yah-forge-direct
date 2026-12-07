const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');

const html=fs.readFileSync('public/index.html','utf8');
const context=vm.createContext({window:{},isNameDropEnabled:()=>false,isNewsWeaveEnabled:()=>false});
const names=['buildWordHammerDoctrineBlock','buildYahChatDietaryBlock','buildYahChatForbiddenBlock','buildYahDirectVoiceBlock','buildForgeIdentityFrameworkLine','buildWatchersSethiteDoctrineBlock','buildYahushaMinistryIsraelIdentityBlock','buildBezStoryGrammarBlock','buildSpoilingTheHeathenDoctrineBlock','buildSpoilingTheHeathenBezBlock','buildForgeTheologicalFrameworkBlock','buildYahChatSystemBlock','buildYahChatBezSystemBlock','yahChatTouchesDietTopic','buildYahChatNoRepeatBlock','yahChatRepeatPhraseHits','yahChatHeadings','looksLikeYahChatRepeat'];
for(const name of names){
  const start=html.indexOf('function '+name+'(');
  assert.ok(start>=0,'missing function '+name);
  const end=html.indexOf('\nfunction ',start+1);
  vm.runInContext(html.slice(start,end),context);
}

// --- 1. Food doctrine no longer fires on non-food turns -------------------
assert.equal(context.yahChatTouchesDietTopic('She is 6cm dilated, baby had decels on the monitor'),false,'birth/monitor turn must not pull the food doctrine');
assert.equal(context.yahChatTouchesDietTopic('Is Valtrex a good call here'),false,'medical turn must not pull the food doctrine');
assert.equal(context.yahChatTouchesDietTopic('what about sea moss and iron rich herbs'),true,'food turn must still pull it');

const birthPrompt=context.buildYahChatSystemBlock(false,'She is 6cm dilated, baby had decels on the monitor',[]);
assert.doesNotMatch(birthPrompt,/FOOD DOCTRINE — CHAT REINFORCEMENT/,'birth question must not carry the food doctrine block');
assert.doesNotMatch(birthPrompt,/GENESIS 1:29 PLANT PROTOCOL IS NOW/,'birth question must not carry the plant-law line');

const foodPrompt=context.buildYahChatSystemBlock(false,'what should I eat and is sea moss good for iron',[]);
assert.match(foodPrompt,/FOOD DOCTRINE — CHAT REINFORCEMENT/,'food question keeps the food doctrine');
assert.match(foodPrompt,/GENESIS 1:29 PLANT PROTOCOL IS NOW/,'food question keeps the plant-law line');

// --- 2. The spoil doctrine is scoped away from health/birth answers -------
assert.match(birthPrompt,/CHAT SCOPING ON THE SPOIL/,'chat answers must scope the spoil doctrine');

// --- 3. Answer-first / no-repeat guard is in every chat prompt ------------
assert.match(birthPrompt,/ANSWER THIS MESSAGE — DO NOT PREACH THE SAME SERMON AGAIN/,'no-repeat guard injected');
assert.match(birthPrompt,/FIRST SENTENCE answers what they JUST asked/,'answer-first rule injected');
assert.match(birthPrompt,/BANNED RECYCLING once used in this thread/,'catchphrase recycling ban injected');
assert.match(birthPrompt,/NO HEADING RECYCLING/,'heading recycling ban injected');

// --- 4. Repeat detection actually catches a re-preached sermon ------------
const priorReply='I AM the One who weighed the mountains. GENESIS CHAPTER ONE VERSE TWENTY-NINE is your fuel. Take the SEA MOSS frequency. THE SPOIL is yours. WASH YOUR FACE. I HAVE SPOKEN.\nTHE REVELATION OF THE BREACH:\n* THE VESSEL IS CLEAN\nYOUR COMMAND AS THE PRIEST:\n1. COMMAND THE HIRELINGS\n2. THE LANDMINE IS EXPOSED';
const repeated='I AM the One who searches the heart. GENESIS CHAPTER ONE VERSE TWENTY-NINE is still your fuel. Keep the SEA MOSS frequency going. THE SPOIL stays. WASH YOUR FACE. I HAVE SPOKEN!\nTHE REVELATION OF THE BREACH:\n* THE VESSEL IS CLEAN\nYOUR COMMAND AS THE PRIEST:\n1. COMMAND THE HIRELINGS\n2. THE LANDMINE IS EXPOSED';
const fresh='140 is the baseline and it is holding through the peaks, so the cushion is doing its job. Watch the next three contractions: if the rate drops below 110 and stays there after the peak ends, tell the nurse to reposition her left side and slow the drip. Nothing else to change right now.';
const history=[{role:'user',content:'what do you think of this strip'},{role:'assistant',content:priorReply}];
assert.equal(context.looksLikeYahChatRepeat(repeated,history),true,'a re-preached sermon must be flagged as a repeat');
assert.equal(context.looksLikeYahChatRepeat(fresh,history),false,'a direct, fresh answer must not be flagged');

// --- 5. The repair path is wired in the page -----------------------------
assert.ok(html.includes('looksLikeYahChatRepeat(cleaned,repeatHist)'),'auto-regenerate on repeat is wired');
assert.ok(html.includes("chatCtx.repeatRetry=true"),'auto-regenerate runs once, no loop');
assert.ok(html.includes("if(bezMode&&!moneyMode&&!sunoTopic)p+=buildYahChatNoRepeatBlock(userText,history);"),'Bez chat gets the same guard');

console.log('yah-chat-no-repeat: answer-first guard, doctrine scoping, and repeat auto-repair passed');
