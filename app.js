(function () {
  'use strict';
  var M = window.Manglish, $ = function (id) { return document.getElementById(id); }, KEY = 'manglish-v1', DK = 'manglish-dict', lastOut = '';
  function dict() { try { return JSON.parse(localStorage.getItem(DK)) || {}; } catch (e) { return {}; } }
  function opts() { return { lowercase: $('lower').checked, samvruthokaram: $('samv').checked, dict: dict() }; }
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) { $('in').value = s.text; $('dir').value = s.dir || 'ml'; $('lower').checked = !!s.lower; $('samv').checked = s.samv !== false; $('digits').checked = !!s.digits; } } catch (e) {}
  function run() {
    var t = $('in').value, out = $('dir').value === 'ml' ? M.toMalayalam(t, opts()) : M.toManglish(t);
    if ($('digits').checked && $('dir').value === 'ml') out = M.mlDigits(out);
    alts(); card();
    $('out').value = out; lastOut = out; $('out').lang = $('dir').value === 'ml' ? 'ml' : 'en'; $('in').lang = $('dir').value === 'ml' ? 'en' : 'ml';
    $('inLabel').firstChild.textContent = $('dir').value === 'ml' ? 'Type in Manglish' : 'Paste Malayalam';
    var words = out.trim() ? out.trim().split(/\s+/).length : 0; $('count').textContent = words + ' words';
    try { localStorage.setItem(KEY, JSON.stringify({ text: t, dir: $('dir').value, lower: $('lower').checked, samv: $('samv').checked, digits: $('digits').checked })); } catch (e) {}
  }
  M.CHEAT.forEach(function (row) { var d = document.createElement('div'), c = document.createElement('code'); d.lang = 'ml'; d.textContent = row[1]; c.textContent = row[0]; d.appendChild(c); $('cheat').appendChild(d); });
  function alts() {
    var box = $('alts'); box.textContent = ''; if ($('dir').value !== 'ml') return;
    var m = /([A-Za-z_]+)[^A-Za-z_]*$/.exec($('in').value); if (!m || dict()[m[1]] || dict()[m[1].toLowerCase()]) return;
    var list = M.alternatives(m[1], opts(), 5); if (!list.length) return;
    var lab = document.createElement('span'); lab.textContent = 'Or did you mean: '; box.appendChild(lab);
    list.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.lang = 'ml'; b.textContent = x.ml; b.title = 'Type it as ' + x.latin; b.onclick = function () { var v = $('in').value, at = v.lastIndexOf(m[1]); $('in').value = v.slice(0, at) + x.latin + v.slice(at + m[1].length); run(); }; box.appendChild(b); });
  }
  function drawDict() {
    var d = dict(), ul = $('dict'); ul.textContent = '';
    Object.keys(d).sort().forEach(function (k) { var li = document.createElement('li'), c = document.createElement('code'), sp = document.createElement('span'), x = document.createElement('button'); c.textContent = k; sp.textContent = ' → ' + d[k]; sp.lang = 'ml'; x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Remove ' + k); x.onclick = function () { var a = dict(); delete a[k]; localStorage.setItem(DK, JSON.stringify(a)); drawDict(); run(); }; li.appendChild(c); li.appendChild(sp); li.appendChild(x); ul.appendChild(li); });
    if (!Object.keys(d).length) { var li0 = document.createElement('li'); li0.className = 'note'; li0.textContent = 'No words yet.'; ul.appendChild(li0); }
  }
  $('dAdd').onclick = function () { var k = $('dk').value.trim(), v = $('dv').value.trim(); if (!/^[A-Za-z_]+$/.test(k) || !v) return; var a = dict(); a[k.toLowerCase()] = v; try { localStorage.setItem(DK, JSON.stringify(a)); } catch (e) {} $('dk').value = ''; $('dv').value = ''; drawDict(); run(); };
  $('dk').addEventListener('input', function () { if (/^[A-Za-z_]+$/.test($('dk').value)) $('dv').placeholder = M.toMalayalam($('dk').value, { samvruthokaram: $('samv').checked }); });
  $('live').addEventListener('input', function () {
    var el = $('live'), c = el.selectionStart == null ? el.value.length : el.selectionStart, r = M.liveConvert(el.value, c, opts());
    if (r.text !== el.value) { if ($('digits').checked) r.text = r.text.slice(0, r.caret).replace(/[0-9]/g, function (d) { return M.mlDigits(d); }) + r.text.slice(r.caret); el.value = r.text; try { el.selectionStart = el.selectionEnd = r.caret; } catch (e) {} }
  });
  $('liveCopy').onclick = function () { var v = $('live').value.replace(/([A-Za-z_]+)$/, function (w) { return M.toMalayalam(w, opts()); }); navigator.clipboard.writeText(v).then(function () { $('liveCopy').textContent = 'Copied'; setTimeout(function () { $('liveCopy').textContent = 'Copy'; }, 1200); }); };
  $('liveClear').onclick = function () { $('live').value = ''; $('live').focus(); };
  $('txt').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('out').value], { type: 'text/plain;charset=utf-8' })); a.download = 'malayalam.txt'; document.body.appendChild(a); a.click(); a.remove(); };
  var BG = { night: ['#0B1F33', '#1E3A8A', '#fff'], sunset: ['#F97316', '#DB2777', '#fff'], leaf: ['#065F46', '#16A34A', '#fff'], paper: ['#FFF8E7', '#F3E5C0', '#3B2F1E'] };
  function card() {
    var cv = $('card'), g = cv.getContext && cv.getContext('2d'); if (!g) return;
    var b = BG[$('bg').value] || BG.night, W = cv.width, H = cv.height, fs = +$('fsz').value, grad = g.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, b[0]); grad.addColorStop(1, b[1]); g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.fillStyle = b[2]; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 ' + fs + 'px "Noto Sans Malayalam", "Manjari", "Karumbi", system-ui, sans-serif';
    var lines = [], maxW = W - 160; ($('out').value || ' ').split('\n').forEach(function (para) { var cur = ''; para.split(/\s+/).forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }); lines.push(cur); });
    var lh = fs * 1.45, y = H / 2 - (lines.length - 1) * lh / 2; lines.slice(0, 14).forEach(function (l, i) { g.fillText(l, W / 2, y + i * lh); });
    if ($('sig').value) { g.font = '500 34px system-ui, sans-serif'; g.globalAlpha = 0.8; g.fillText($('sig').value, W / 2, H - 80); g.globalAlpha = 1; }
  }
  $('png').onclick = function () { card(); $('card').toBlob(function (bl) { var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'malayalam-quote.png'; document.body.appendChild(a); a.click(); a.remove(); }); };
  ['bg', 'fsz', 'sig'].forEach(function (k) { $(k).addEventListener('input', card); $(k).addEventListener('change', card); });
  ['in', 'lower', 'samv', 'digits'].forEach(function (k) { $(k).addEventListener('input', run); $(k).addEventListener('change', run); });
  $('dir').addEventListener('change', function () { $('in').value = lastOut; run(); });
  $('copy').onclick = function () { navigator.clipboard.writeText($('out').value).then(function () { $('copy').textContent = 'Copied'; setTimeout(function () { $('copy').textContent = 'Copy'; }, 1200); }); };
  $('wa').onclick = function () { window.open('https://wa.me/?text=' + encodeURIComponent($('out').value), '_blank', 'noopener'); };
  drawDict(); run();
})();
