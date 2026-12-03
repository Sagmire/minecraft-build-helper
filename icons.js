'use strict';

// 🎨 Pixel-art icons for the menu and page headers, drawn in the app's own blocky style.
// Each icon is 16 rows of 16 letters; each letter is a colour from ICON_COLORS and "." is clear.

const ICON_COLORS = {
  k: '#2b2620', w: '#f6f2e7', g: '#d3cdbd', G: '#8d8a82', D: '#5f5c55', b: '#a06a3c',
  B: '#6b4425', r: '#c4422f', y: '#f2c84b', Y: '#c99a2a', e: '#6cae40', E: '#3f7326',
  u: '#5f97d6', U: '#9fd0f5', o: '#e58a2e', p: '#e8b4c8', s: '#f9e08a',
};

const ICONS = {
  learn: [
    '................',
    '................',
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwkkwwwwwk.',
    '.kwGGGwkkwGGGwk.',
    '.kwwwwwkkwwwwwk.',
    '.kwGGwwkkwGGwwk.',
    '.kwwwwwkkwwwwwk.',
    '.kwGGGwkkwGGGwk.',
    '.kwwwwwkkwwwwwk.',
    '.kwGGwwkkwGGwwk.',
    '.kwwwwwkkwwwwwk.',
    '.BBBBBBkkBBBBBB.',
    'kkkkkkkkkkkkkkkk',
    '.BBBBBBBBBBBBBB.',
    '................',
  ],
  palettes: [
    '................',
    '.kkkkkk..kkkkkk.',
    '.keeeek..kUUUUk.',
    '.keeeek..kUUUUk.',
    '.kEEEEk..kuuuuk.',
    '.kEEEEk..kuuuuk.',
    '.kkkkkk..kkkkkk.',
    '................',
    '................',
    '.kkkkkk..kkkkkk.',
    '.kbbbbk..kssssk.',
    '.kbbbbk..kssssk.',
    '.kBBBBk..kYYYYk.',
    '.kBBBBk..kYYYYk.',
    '.kkkkkk..kkkkkk.',
    '................',
  ],
  inspiration: [
    '................',
    '................',
    '.BBBBBBBBBBBBBB.',
    '.BbbbbbbbbbbbbB.',
    '.BbUUUUUUUUUUbB.',
    '.BbUUUUUUUyyUbB.',
    '.BbUUUUUUUyyUbB.',
    '.BbUUUeUUUUUUbB.',
    '.BbUUeEEUUUeUbB.',
    '.BbUeeeeeUeeebB.',
    '.BbeeeeeeeeeebB.',
    '.BbEEEEEEEEEEbB.',
    '.BbbbbbbbbbbbbB.',
    '.BBBBBBBBBBBBBB.',
    '................',
    '................',
  ],
  planner: [
    '................',
    'kkkkkkkkkkkkk...',
    'kuuuUuuuUuuuk...',
    'kuuuUuuuUuuuk.rr',
    'kuuuUuuuUuuuk.yY',
    'kUUUUUUUUUUUkyY.',
    'kuwwwwwwUuuuyY..',
    'kuwuUuuwUuuyY...',
    'kuwuUuuwUuyYk...',
    'kUwUUUUwUyYUk...',
    'kuwuUuuwyYuuk...',
    'kuwwuwwsUuuuk...',
    'kuuuUuDuUuuuk...',
    'kkkkkkkkkkkkk...',
    '................',
    '................',
  ],
  checklist: [
    '......DDDD......',
    '.....GGGGGG.....',
    '..BBBGGGGGGBBB..',
    '..BwwGGeGGGwwB..',
    '..BwewewGGGGwB..',
    '..BwwewwwwwwwB..',
    '..BwwwwwwwwwwB..',
    '..BwwwwewwwwwB..',
    '..BwewewGGGGwB..',
    '..BwwewwwwwwwB..',
    '..BwwwwwwwwwwB..',
    '..BwwwwewwwwwB..',
    '..BwewewGGGGwB..',
    '..BwwewwwwwwwB..',
    '..BwwwwwwwwwwB..',
    '..BBBBBBBBBBBB..',
  ],
  settings: [
    '................',
    '.......GG.......',
    '.......GG.......',
    '...GGGGGGGGGG...',
    '...GGGGGGGGGG...',
    '...GGGGGGGGGG...',
    '...GGGDDDDGGG...',
    '.GGGGGD..DGGGGG.',
    '.GGGGGD..DGGGGG.',
    '...GGGDDDDGGG...',
    '...GGGGGGGGGG...',
    '...GGGGGGGGGG...',
    '...GGGGGGGGGG...',
    '.......GG.......',
    '.......GG.......',
    '................',
  ],
};

const iconUrls = new Map();

function iconUrl(name) {
  if (!iconUrls.has(name)) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 16;
    const ctx = canvas.getContext('2d');
    ICONS[name].forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '.') return;
      ctx.fillStyle = ICON_COLORS[ch];
      ctx.fillRect(x, y, 1, 1);
    }));
    iconUrls.set(name, canvas.toDataURL());
  }
  return iconUrls.get(name);
}

// An icon as a picture (sized by CSS), hidden from screen readers since a label goes with it.
function pixelIcon(name, extraClass = '') {
  return el('span', {
    class: `pixel-icon ${extraClass}`.trim(), 'aria-hidden': 'true',
    style: { backgroundImage: `url(${iconUrl(name)})` },
  });
}
