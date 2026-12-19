const fs = require('fs');
const path = require('path');

// The sound processor names each sprite after its raw file, so every sound the
// game plays needs a raw file of exactly that name, case included.
const rawDir = path.join(__dirname, 'assets/sounds/raw');

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return entry.name.endsWith('.js') && !entry.name.endsWith('.test.js')
      ? [full]
      : [];
  });
}

describe('sound sprites', () => {
  it('has a raw file for every sound the game plays', () => {
    const raw = new Set(
      fs.readdirSync(rawDir).map(name => path.parse(name).name)
    );
    const played = new Set();
    for (const file of sourceFiles(__dirname)) {
      for (const match of fs
        .readFileSync(file, 'utf8')
        .matchAll(/\.play\('([\w-]+)'/g)) {
        played.add(match[1]);
      }
    }
    expect(played.size).toBeGreaterThan(0);
    expect([...played].filter(name => !raw.has(name))).toEqual([]);
  });
});
