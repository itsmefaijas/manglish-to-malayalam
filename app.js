(function () {
  'use strict';
  var M = window.Manglish, $ = function (id) { return document.getElementById(id); }, KEY = 'manglish-v1', lastOut = '';
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) { $('in').value = s.text; $('dir').value = s.dir || 'ml'; $('lower').checked = !!s.lower; $('samv').checked = s.samv !== false; } } catch (e) {}
  function run() {
    var t = $('in').value, out = $('dir').value === 'ml' ? M.toMalayalam(t, { lowercase: $('lower').checked, samvruthokaram: $('samv').checked }) : M.toManglish(t);
    $('out').value = out; lastOut = out; $('out').lang = $('dir').value === 'ml' ? 'ml' : 'en'; $('in').lang = $('dir').value === 'ml' ? 'en' : 'ml';
    $('inLabel').firstChild.textContent = $('dir').value === 'ml' ? 'Type in Manglish' : 'Paste Malayalam';
    var words = out.trim() ? out.trim().split(/\s+/).length : 0; $('count').textContent = words + ' words';
    try { localStorage.setItem(KEY, JSON.stringify({ text: t, dir: $('dir').value, lower: $('lower').checked, samv: $('samv').checked })); } catch (e) {}
  }
  M.CHEAT.forEach(function (row) { var d = document.createElement('div'), c = document.createElement('code'); d.lang = 'ml'; d.textContent = row[1]; c.textContent = row[0]; d.appendChild(c); $('cheat').appendChild(d); });
  ['in', 'lower', 'samv'].forEach(function (k) { $(k).addEventListener('input', run); $(k).addEventListener('change', run); });
  $('dir').addEventListener('change', function () { $('in').value = lastOut; run(); });
  $('copy').onclick = function () { navigator.clipboard.writeText($('out').value).then(function () { $('copy').textContent = 'Copied'; setTimeout(function () { $('copy').textContent = 'Copy'; }, 1200); }); };
  $('wa').onclick = function () { window.open('https://wa.me/?text=' + encodeURIComponent($('out').value), '_blank', 'noopener'); };
  run();
})();
