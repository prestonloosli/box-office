// Box Office daily puzzle.
// Picks 7 prompts from the pool using today's date, so everyone who plays
// on the same day gets the same 7 prompts. Tomorrow it picks a new set.

// Turns a piece of text (like "2026-12-09") into a number.
function hashText(text) {
  var h = 2166136261;
  for (var k = 0; k < text.length; k++) {
    h ^= text.charCodeAt(k);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// A tiny random number generator. Give it the same seed and it
// produces the same "random" numbers every time.
function seededRandom(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Today's date as text, using the player's own clock (like "2026-12-09").
function todayKey() {
  var d = new Date();
  var month = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

// Shuffle a copy of the pool using the date as the seed, then take the first `count`.
function pickDaily(pool, count, key) {
  var random = seededRandom(hashText(key));
  var copy = pool.slice();
  for (var k = copy.length - 1; k > 0; k--) {
    var j = Math.floor(random() * (k + 1));
    var temp = copy[k]; copy[k] = copy[j]; copy[j] = temp;
  }
  return copy.slice(0, count);
}

var PUZZLE_DATE = todayKey();
PROMPTS = pickDaily(PROMPTS.concat(MORE_PROMPTS), 7, PUZZLE_DATE);
// Krillion-style fixed points: each answer pays its tier's value.
// Only the single rarest answer in each prompt is worth 100.
PROMPTS.forEach(function (p) {
  var topIndex = 0;
  p.answers.forEach(function (a, n) {
    if (a.pts > p.answers[topIndex].pts) topIndex = n;
  });
  p.answers.forEach(function (a, n) {
    var r = a.pts;
    if (n === topIndex) a.pts = 100;
    else a.pts = r >= 70 ? 85 : r >= 45 ? 60 : r >= 20 ? 30 : 10;
  });
});