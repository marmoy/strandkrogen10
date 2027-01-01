// Picks the background pattern (public/patterns/<name>.svg) for today and sets <html data-season>.
// Inlined into <head> by BaseLayout, so the right pattern shows from the first paint.
// Holidays win over the four seasons. ?season=<name> previews a pattern.
(function () {
  var names = ['winter', 'spring', 'summer', 'fall', 'christmas', 'newyear', 'easter', 'fastelavn', 'sankthans', 'halloween'];
  function easter(y) { // Gregorian Easter Sunday (Anonymous Gregorian algorithm)
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  }
  function pick(now) {
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var md = (t.getMonth() + 1) * 100 + t.getDate(); // e.g. 1224 = 24 December
    var toEaster = Math.round((easter(t.getFullYear()) - t) / 864e5); // days until Easter Sunday
    if (md >= 1217 && md <= 1227) return 'christmas'; // the Christmas weeks
    if (md >= 1228 || md <= 102) return 'newyear'; // New Year's week
    if (toEaster >= -1 && toEaster <= 7) return 'easter'; // Palm Sunday to Easter Monday
    if (toEaster >= 48 && toEaster <= 52) return 'fastelavn'; // Thursday to Monday around Fastelavn Sunday
    if (md >= 620 && md <= 624) return 'sankthans'; // Midsummer (Sankt Hans aften, 23 June)
    if (md >= 1025 && md <= 1101) return 'halloween';
    var m = t.getMonth();
    return m <= 1 || m === 11 ? 'winter' : m <= 4 ? 'spring' : m <= 7 ? 'summer' : 'fall';
  }
  if (typeof document === 'undefined') { module.exports = pick; return; } // for testing in Node
  try {
    var q = new URLSearchParams(location.search).get('season');
    document.documentElement.dataset.season = names.indexOf(q) >= 0 ? q : pick(new Date());
  } catch (e) {}
})();
