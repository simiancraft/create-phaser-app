const { spawnSync } = require('child_process');
const path = require('path');

// ESLint 9 loads its config through a dynamic import, which Jest's module
// sandbox refuses; run the CLI the way the lint script does instead.
const root = path.resolve(__dirname, '..');

describe('lint configuration', () => {
  it('parses the decorators and class properties the Babel config compiles', () => {
    const source = [
      'const logged = target => target;',
      '@logged',
      'export class Ship {',
      '  speed = 3;',
      '}',
      ''
    ].join('\n');
    const lint = spawnSync(
      process.execPath,
      [
        path.join(root, 'node_modules/eslint/bin/eslint.js'),
        '--stdin',
        '--stdin-filename',
        'src/decorated.js',
        '--format',
        'json'
      ],
      { cwd: root, input: source, encoding: 'utf8' }
    );
    const [result] = JSON.parse(lint.stdout);
    expect(result.messages.filter(m => m.fatal)).toEqual([]);
  });
});
