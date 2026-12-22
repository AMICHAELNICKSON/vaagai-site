/**
 * Small line drawings used on the invitation cards.
 * Each function returns an SVG string (200 x 120). Colours come from the card:
 *   .a = accent   .b = text colour   .c = card background   .s = accent outline
 * To add a motif: write a function here and add it to MOTIFS below.
 */

export function gopuram() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true"><rect class="a" x="26" y="108" width="148" height="8"/>';
  for (var i = 0; i < 6; i++) {
    var w = 140 - i * 20, y = 108 - (i + 1) * 14, x = 100 - w / 2, k = Math.max(2, Math.floor(w / 18));
    s += '<rect class="a" x="' + x + '" y="' + y + '" width="' + w + '" height="12"/><rect class="a" x="' + (x - 3) + '" y="' + (y - 2) + '" width="' + (w + 6) + '" height="3"/>';
    for (var j = 0; j < k; j++) s += '<rect class="c" x="' + (x + 8 + j * ((w - 21) / (k - 1))).toFixed(1) + '" y="' + (y + 3) + '" width="5" height="7" rx="2.5"/>';
  }
  return s + '<rect class="a" x="92" y="12" width="16" height="6"/><ellipse class="a" cx="94" cy="9" rx="3" ry="5"/><ellipse class="a" cx="100" cy="7" rx="3" ry="6"/><ellipse class="a" cx="106" cy="9" rx="3" ry="5"/><path class="c" d="M92 116V98Q100 88 108 98V116Z"/></svg>';
}
function lotus() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true"><path class="s" d="M10 108H190"/>';
  [-72, -48, -24, 24, 48, 72].forEach(function (a) { s += '<ellipse class="a" style="opacity:.5" cx="100" cy="72" rx="10" ry="32" transform="rotate(' + a + ' 100 106)"/>'; });
  [-30, 0, 30].forEach(function (a) { s += '<ellipse class="a" cx="100" cy="72" rx="11" ry="34" transform="rotate(' + a + ' 100 106)"/>'; });
  return s + '<circle class="c" cx="100" cy="104" r="5"/></svg>';
}
function lamp() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true"><path class="a" d="M78 117h44l-7-11H85z"/><rect class="a" x="97" y="50" width="6" height="58"/>';
  [64, 78, 92].forEach(function (y) { s += '<ellipse class="a" cx="100" cy="' + y + '" rx="13" ry="3.5"/>'; });
  s += '<path class="a" d="M66 50Q100 68 134 50L127 41H73Z"/><path class="a" d="M60 40Q72 52 84 40Z"/><path class="a" d="M116 40Q128 52 140 40Z"/>';
  s += '<path class="fl" style="fill:#F2A900" d="M100 8C91 22 91 34 100 41C109 34 109 22 100 8Z"/><path class="fl" style="fill:#F2A900" d="M72 22C67 30 67 36 72 40C77 36 77 30 72 22Z"/><path class="fl" style="fill:#F2A900" d="M128 22C123 30 123 36 128 40C133 36 133 30 128 22Z"/>';
  return s + '</svg>';
}
function bangles() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true">', c = ["#D81B60", "#1E7B4A", "#F2A900"];
  for (var i = 0; i < 7; i++) { var x = 34 + i * 22; s += '<circle cx="' + x + '" cy="60" r="24" fill="none" stroke="' + c[i % 3] + '" stroke-width="6"/><circle cx="' + x + '" cy="60" r="24" class="s" style="stroke-dasharray:2 5;stroke-width:1.2"/>'; }
  return s + '</svg>';
}
function house() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true"><path class="a" d="M46 62L100 14L154 62Z"/><rect class="a" x="58" y="62" width="84" height="40" style="opacity:.85"/><path class="c" d="M90 102V82Q100 72 110 82V102Z"/><rect class="c" x="66" y="72" width="14" height="14" rx="2"/><rect class="c" x="120" y="72" width="14" height="14" rx="2"/>';
  for (var i = 0; i < 9; i++) s += '<circle class="a tw" style="animation-delay:' + (i * .25) + 's" cx="' + (30 + i * 17) + '" cy="112" r="2.4"/>';
  return s + '</svg>';
}
function balloons() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true">';
  [[62, 44, "#E4405F", 0], [100, 36, "#F2A900", .6], [138, 44, "#1E7B4A", 1.2]].forEach(function (b) {
    s += '<g class="fy" style="animation-delay:' + b[3] + 's"><path class="s" d="M' + b[0] + ' 72Q100 96 100 118"/><ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="22" ry="27" fill="' + b[2] + '"/><ellipse cx="' + (b[0] - 7) + '" cy="' + (b[1] - 10) + '" rx="5" ry="8" fill="#fff" opacity=".4"/></g>';
  });
  return s + '</svg>';
}
function stars() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true"><path class="a" d="M92 14a44 44 0 1 0 42 62a36 36 0 1 1 -42 -62z"/>';
  [[40, 30, 7], [58, 80, 5], [150, 24, 8], [168, 70, 6], [132, 100, 5], [22, 62, 4]].forEach(function (p, i) {
    s += '<path class="a tw" style="animation-delay:' + (i * .4) + 's" d="M' + p[0] + ' ' + (p[1] - p[2]) + 'L' + (p[0] + p[2] * .28) + ' ' + (p[1] - p[2] * .28) + 'L' + (p[0] + p[2]) + ' ' + p[1] + 'L' + (p[0] + p[2] * .28) + ' ' + (p[1] + p[2] * .28) + 'L' + p[0] + ' ' + (p[1] + p[2]) + 'L' + (p[0] - p[2] * .28) + ' ' + (p[1] + p[2] * .28) + 'L' + (p[0] - p[2]) + ' ' + p[1] + 'L' + (p[0] - p[2] * .28) + ' ' + (p[1] - p[2] * .28) + 'Z"/>';
  });
  return s + '</svg>';
}
function jasmine() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true"><path class="s" d="M10 78Q100 20 190 78"/>';
  [[30, 62], [62, 46], [100, 40], [138, 46], [170, 62]].forEach(function (p, n) {
    s += '<g transform="translate(' + p[0] + ' ' + p[1] + ')" class="fy" style="animation-delay:' + (n * .3) + 's">';
    for (var k = 0; k < 5; k++) s += '<ellipse cx="0" cy="-9" rx="5" ry="10" fill="#FFF8E6" stroke="#B9A57A" stroke-width=".6" transform="rotate(' + (k * 72) + ')"/>';
    s += '<circle class="a" r="3.4"/></g>';
  });
  return s + '</svg>';
}
function cradle() {
  return '<svg viewBox="0 0 200 120" aria-hidden="true"><rect class="a" x="36" y="8" width="128" height="5" rx="2"/><path class="s" d="M60 13L52 78M140 13L148 78" style="stroke-width:1.6"/><g class="fy"><path class="a" d="M36 74Q100 122 164 74Z"/><path class="s" d="M46 84Q100 112 154 84" style="stroke:var(--bg);stroke-width:1.2"/><path class="c" d="M100 100C84 88 90 76 100 84C110 76 116 88 100 100Z"/></g></svg>';
}
function peacock() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true"><path class="s" d="M100 118V60" style="stroke-width:2"/>';
  for (var i = -9; i <= 9; i++) { var a = i * 7 * Math.PI / 180, x2 = 100 + Math.sin(a) * 76, y2 = 64 - Math.cos(a) * 54; s += '<path class="s" style="stroke-width:.9" d="M100 74Q' + (100 + Math.sin(a) * 40) + ' ' + (60 - Math.cos(a) * 24) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>'; }
  return s + '<ellipse cx="100" cy="46" rx="26" ry="36" fill="#1E7B4A"/><ellipse cx="100" cy="46" rx="19" ry="28" fill="#0E3B4F"/><ellipse cx="100" cy="46" rx="12" ry="19" fill="#2AA6B8"/><ellipse class="a" cx="100" cy="46" rx="6" ry="10"/></svg>';
}
function kolam() {
  var s = '<svg viewBox="0 0 200 120" aria-hidden="true">';
  function rose(k, R, rot) { var d = "", end = k % 2 ? Math.PI : Math.PI * 2; for (var i = 0; i <= 240; i++) { var t = end * i / 240, r = R * Math.cos(k * t); d += (i ? "L" : "M") + (100 + r * Math.cos(t + rot)).toFixed(1) + " " + (60 + r * Math.sin(t + rot)).toFixed(1); } return d + "Z"; }
  s += '<path class="s" d="' + rose(4, 56, 0) + '"/><path class="s" d="' + rose(6, 40, .26) + '"/><path class="s" d="' + rose(3, 26, .5) + '"/>';
  for (var i = -3; i <= 3; i++) for (var j = -1; j <= 1; j++) if ((i + j) % 2 === 0) s += '<circle class="a tw" style="animation-delay:' + ((i + 3) * .2) + 's" cx="' + (100 + i * 26) + '" cy="' + (60 + j * 26) + '" r="1.8"/>';
  return s + '</svg>';
}

export const MOTIFS = { gopuram, lotus, lamp, bangles, house, balloons, stars, jasmine, cradle, peacock, kolam };
