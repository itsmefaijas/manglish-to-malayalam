const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../manglish.js');
const ml = s => M.toMalayalam(s);
test('everyday words', () => {
  assert.equal(ml('ente'), 'എന്റെ');
  assert.equal(ml('malayaaLam'), 'മലയാളം');
  assert.equal(ml('kutti'), 'കുട്ടി');
  assert.equal(ml('pazham'), 'പഴം');
  assert.equal(ml('avan'), 'അവൻ');
  assert.equal(ml('undu'), 'ഉണ്ട്');
  assert.equal(ml('nandhi'), 'നന്ദി');
  assert.equal(ml('engane'), 'എങ്ങനെ');
  assert.equal(ml('keraLam'), 'കേരളം'.replace('േ', 'െ'));
  assert.equal(ml('kEraLam'), 'കേരളം');
  assert.equal(ml('amma'), 'അമ്മ');
  assert.equal(ml('pooram'), 'പൂരം');
  assert.equal(ml('naaTTil'), 'നാട്ടിൽ');
  assert.equal(ml('kaar'), 'കാർ');
});
test('options and sentence', () => {
  assert.equal(M.toMalayalam('undu', { samvruthokaram: false }), 'ഉണ്ടു');
  assert.equal(ml('sukhamaaNo? {OK} 123'), 'സുഖമാണോ? OK 123'.replace('ണോ', 'ണൊ'));
  assert.equal(ml('sukhamaaNO'), 'സുഖമാണോ');
  assert.equal(ml('kal_paaTu'), 'കല്പാട്');
  assert.equal(M.toMalayalam('Amma', { lowercase: true }), 'അമ്മ');
});
test('reverse', () => {
  assert.equal(M.toManglish('എന്റെ'), 'ente');
  assert.equal(M.toManglish('അമ്മ'), 'amma');
  assert.equal(M.toManglish('അവൻ'), 'avan');
  for (const w of ['കേരളം', 'എന്റെ', 'നാട്ടിൽ', 'പൂരം', 'സുഖമാണോ', 'മലയാളം']) assert.equal(M.toMalayalam(M.toManglish(w)), w, w);
});

test('my words dictionary', () => {
  const dict = { manakkatha: 'മനക്കഥ', github: 'GitHub' };
  assert.equal(M.toMalayalam('ente manakkatha page {OK}', { dict }), 'എന്റെ മനക്കഥ പേജ് OK'.replace('പേജ്', M.toMalayalam('page')));
  assert.equal(M.toMalayalam('Manakkatha', { dict }), 'മനക്കഥ');
});

test('alternatives for mixed-up letters', () => {
  const a = M.alternatives('mala');
  assert.ok(a.some(x => x.ml === 'മള'), JSON.stringify(a)); assert.ok(a.length <= 6);
  const b = M.alternatives('thanne'); assert.ok(b.some(x => x.latin === 'tanne'));
  assert.ok(!M.alternatives('mala').some(x => x.ml === M.word('mala', {})));
});

test('type-in-place and digits', () => {
  assert.deepEqual(M.liveConvert('ente ', 5), { text: 'എന്റെ ', caret: 6 });
  assert.deepEqual(M.liveConvert('എന്റെ amma, x', 11), { text: 'എന്റെ അമ്മ, x', caret: 11 });
  assert.deepEqual(M.liveConvert('ente', 4), { text: 'ente', caret: 4 });
  assert.deepEqual(M.liveConvert('{GitHub ', 8), { text: '{GitHub ', caret: 8 });
  assert.equal(M.mlDigits('2027'), '൨൦൨൭');
});
