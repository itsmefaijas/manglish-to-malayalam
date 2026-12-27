/* Manglish (Malayalam in English letters) ⇄ Malayalam script. Browser: window.Manglish. Node: require('./manglish.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Manglish = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var V = '\u0D4D'; // virama
  // consonants and common clusters, longest first when matching
  var CONS = {
    nthh: 'ന്ഥ', ndh: 'ന്ദ', nth: 'ന്ത', chh: 'ഛ', thh: 'ഥ',
    kh: 'ഖ', gh: 'ഘ', ng: 'ങ്ങ', nk: 'ങ്ക', ch: 'ച', jh: 'ഝ', nj: 'ഞ', Th: 'ഠ', tt: 'ട്ട', Dh: 'ഢ', th: 'ത', dh: 'ദ', nd: 'ണ്ട', nt: 'ന്റ', ph: 'ഫ', bh: 'ഭ', zh: 'ഴ', sh: 'ശ',
    k: 'ക', c: 'ക', q: 'ക', g: 'ഗ', j: 'ജ', T: 'ട', t: 'ട', D: 'ഡ', d: 'ഡ', N: 'ണ', n: 'ന', p: 'പ', f: 'ഫ', b: 'ബ', m: 'മ', y: 'യ', r: 'ര', R: 'റ', l: 'ല', L: 'ള', v: 'വ', w: 'വ', S: 'ഷ', s: 'സ', h: 'ഹ', x: 'ക്സ', z: 'സ'
  };
  var VOWELS = { // [independent, sign]
    aa: ['ആ', 'ാ'], A: ['ആ', 'ാ'], ai: ['ഐ', 'ൈ'], au: ['ഔ', 'ൌ'], ou: ['ഔ', 'ൌ'], ae: ['ഏ', 'േ'], ee: ['ഈ', 'ീ'], ii: ['ഈ', 'ീ'], I: ['ഈ', 'ീ'],
    oo: ['ഊ', 'ൂ'], uu: ['ഊ', 'ൂ'], U: ['ഊ', 'ൂ'], oa: ['ഓ', 'ോ'], O: ['ഓ', 'ോ'], E: ['ഏ', 'േ'],
    a: ['അ', ''], i: ['ഇ', 'ി'], u: ['ഉ', 'ു'], e: ['എ', 'െ'], o: ['ഒ', 'ൊ']
  };
  var CHILLU = { 'ന': 'ൻ', 'ണ': 'ൺ', 'ല': 'ൽ', 'ള': 'ൾ', 'ര': 'ർ', 'റ': 'ർ', 'മ': 'ം' };
  var CKEYS = Object.keys(CONS).sort(function (a, b) { return b.length - a.length; }), VKEYS = Object.keys(VOWELS).sort(function (a, b) { return b.length - a.length; });
  function match(keys, s, i) { for (var k = 0; k < keys.length; k++) if (s.substr(i, keys[k].length) === keys[k]) return keys[k]; return null; }
  /** convert one Latin word. o: {samvruthokaram (final u → ്, default true), chillu (default true)} */
  function word(w, o) {
    var out = '', prevCons = false, lastKey = '', i = 0;
    while (i < w.length) {
      var ch = w[i];
      if (ch === '_') { if (prevCons) out += V; prevCons = false; i++; continue; }
      if (ch === 'M') { out += 'ം'; prevCons = false; i++; continue; }
      if (ch === 'H') { out += 'ഃ'; prevCons = false; i++; continue; }
      var v = match(VKEYS, w, i);
      if (v) {
        var end = i + v.length >= w.length;
        if (prevCons) { if (v === 'u' && end && o.samvruthokaram !== false && out.length) out += V; else out += VOWELS[v][1]; }
        else out += VOWELS[v][0];
        prevCons = false; i += v.length; continue;
      }
      var c = match(CKEYS, w, i);
      if (c) { if (prevCons) out += V; out += CONS[c]; prevCons = true; lastKey = c; i += c.length; continue; }
      if (prevCons) { out += V; prevCons = false; }
      out += ch; i++;
    }
    if (prevCons) { var last = out[out.length - 1]; if (o.chillu !== false && CHILLU[last] && lastKey.length === 1) out = out.slice(0, -1) + CHILLU[last]; else out += V; }
    return out;
  }
  /** convert a whole text; words are runs of Latin letters and _ ; anything inside {curly braces} is kept as typed */
  function toMalayalam(text, o) {
    o = o || {};
    return String(text || '').split(/(\{[^}]*\})/).map(function (part) {
      if (/^\{[^}]*\}$/.test(part)) return part.slice(1, -1);
      return part.replace(/[A-Za-z_]+/g, function (w) {
        if (o.dict) { var hit = o.dict[w] != null ? o.dict[w] : o.dict[w.toLowerCase()]; if (hit != null) return hit; }
        return word(o.lowercase ? w.toLowerCase() : w, o);
      });
    }).join('');
  }
  // reverse: Malayalam → simple Manglish
  var RC = {}, RV = {}, RI = {};
  ['k', 'kh', 'g', 'gh', 'ch', 'chh', 'j', 'jh', 'nj', 'T', 'Th', 'D', 'Dh', 'N', 'th', 'thh', 'dh', 'n', 'p', 'ph', 'b', 'bh', 'm', 'y', 'r', 'l', 'v', 'sh', 'S', 's', 'h', 'L', 'zh', 'R'].forEach(function (k) { if (CONS[k] && CONS[k].length === 1) RC[CONS[k]] = k === 'T' ? 't' : k === 'D' ? 'd' : k; });
  RC['ങ'] = 'ng'; RC['ഫ'] = 'f';
  Object.keys(VOWELS).forEach(function (k) { if (k.length <= 2 && !/[AIUEO]/.test(k)) { if (!RI[VOWELS[k][0]]) RI[VOWELS[k][0]] = k; if (VOWELS[k][1] && !RV[VOWELS[k][1]]) RV[VOWELS[k][1]] = k; } });
  RV['ൗ'] = 'au';
  var RCH = { 'ൻ': 'n', 'ൺ': 'N', 'ൽ': 'l', 'ൾ': 'L', 'ർ': 'r', 'ം': 'm', 'ഃ': 'h' };
  function toManglish(text) {
    var a = Array.from(String(text || '')), out = '';
    for (var i = 0; i < a.length; i++) {
      var c = a[i], next = a[i + 1];
      if (c === 'ന' && next === V && a[i + 2] === 'റ') { out += 'nt'; i += 2; if (RV[a[i + 1]]) { out += RV[a[i + 1]]; i++; } else if (a[i + 1] === V) { i++; out += 'u'; } else out += 'a'; continue; }
      if (RC[c]) { out += RC[c]; if (next === V) { i++; if (!a[i + 1] || !RC[a[i + 1]]) out += 'u'; } else if (RV[next]) { out += RV[next]; i++; } else out += 'a'; continue; }
      if (RI[c]) { out += RI[c]; continue; }
      if (RCH[c]) { out += RCH[c]; continue; }
      out += c;
    }
    return out;
  }
  var CHEAT = [['a aa i ee u oo e E ai o O au', 'അ ആ ഇ ഈ ഉ ഊ എ ഏ ഐ ഒ ഓ ഔ'], ['k kh g gh ng', 'ക ഖ ഗ ഘ ങ്ങ'], ['ch chh j jh nj', 'ച ഛ ജ ഝ ഞ'], ['t/T Th D Dh N', 'ട ഠ ഡ ഢ ണ'], ['th thh dh n', 'ത ഥ ദ ന'], ['p ph/f b bh m', 'പ ഫ ബ ഭ മ'], ['y r R l L zh v', 'യ ര റ ല ള ഴ വ'], ['sh S s h', 'ശ ഷ സ ഹ'], ['nt nd tt ndh', 'ന്റ ണ്ട ട്ട ന്ദ'], ['M H _', 'ം ഃ (break)']];
  /** Other ways a word could be meant, for the letters people mix up (n/N, l/L, r/R, t/th, d/dh, e/E, o/O). */
  function alternatives(w, o, max) {
    var swaps = [['n', 'N'], ['l', 'L'], ['r', 'R'], ['th', 't'], ['dh', 'd'], ['e', 'E'], ['o', 'O'], ['s', 'sh']], seen = {}, out = [], first = word(w, o || {});
    seen[first] = 1;
    swaps.forEach(function (p) {
      [[p[0], p[1]], [p[1], p[0]]].forEach(function (q) {
        var idx = w.indexOf(q[0]);
        while (idx >= 0) {
          if (q[0] === 't' && w[idx + 1] === 'h') { idx = w.indexOf(q[0], idx + 1); continue; }
          if (q[0] === 'd' && w[idx + 1] === 'h') { idx = w.indexOf(q[0], idx + 1); continue; }
          if (q[0] === 's' && w[idx + 1] === 'h') { idx = w.indexOf(q[0], idx + 1); continue; }
          var v = w.slice(0, idx) + q[1] + w.slice(idx + q[0].length), r = word(v, o || {});
          if (!seen[r]) { seen[r] = 1; out.push({ latin: v, ml: r }); }
          idx = w.indexOf(q[0], idx + 1);
        }
      });
    });
    return out.slice(0, max || 6);
  }
  /**
   * Type-in-place: when the text before the caret ends with a space or punctuation, the Latin word just before it
   * turns into Malayalam. Returns { text, caret }.
   */
  function liveConvert(text, caret, o) {
    var before = text.slice(0, caret), after = text.slice(caret), m = /([A-Za-z_]+)([\s.,!?;:)"'-])$/.exec(before);
    if (!m) return { text: text, caret: caret };
    var open = before.lastIndexOf('{'), close = before.lastIndexOf('}');
    if (open > close) return { text: text, caret: caret };
    var conv = toMalayalam(m[1], o), nb = before.slice(0, before.length - m[0].length) + conv + m[2];
    return { text: nb + after, caret: nb.length };
  }
  /** Malayalam digits ൦–൯. */
  function mlDigits(s) { return String(s || '').replace(/[0-9]/g, function (d) { return String.fromCharCode(0x0D66 + +d); }); }
  return { alternatives: alternatives, liveConvert: liveConvert, mlDigits: mlDigits, CONS: CONS, VOWELS: VOWELS, CHEAT: CHEAT, word: word, toMalayalam: toMalayalam, toManglish: toManglish };
});
