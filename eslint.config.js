const babelParser = require('@babel/eslint-parser');
const globals = require('globals');
const importPlugin = require('eslint-plugin-import');
const prettierPlugin = require('eslint-plugin-prettier');
const reactPlugin = require('eslint-plugin-react');

module.exports = [
  {
    files: ['**/*.js'],
    plugins: {
      prettier: prettierPlugin,
      import: importPlugin,
      react: reactPlugin
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      // Babel's parser, so lint accepts what the Babel config compiles (decorators, class properties).
      parser: babelParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2015,
        Phaser: 'writable'
      }
    },
    settings: {
      'import/core-modules': ['phaser'],
      // No react dependency to detect; pin a version so the plugin does not warn.
      react: {
        version: '16.9'
      }
    },
    rules: {
      'prettier/prettier': [
        'warn',
        {
          singleQuote: true,
          endOfLine: 'lf',
          tabWidth: 2,
          // Prettier 3 changed these defaults; keep the Prettier 1 style.
          trailingComma: 'none',
          arrowParens: 'avoid'
        }
      ],
      'no-unused-vars': [
        'warn',
        {
          args: 'none',
          // ESLint 9 changed the default to "all"; keep the ESLint 6 behavior.
          caughtErrors: 'none',
          ignoreRestSiblings: true
        }
      ],
      'react/jsx-no-duplicate-props': ['warn', { ignoreCase: true }],
      'react/jsx-no-target-blank': 'warn',
      'react/jsx-no-undef': 'error',
      'react/jsx-pascal-case': [
        'warn',
        {
          allowAllCaps: true,
          ignore: []
        }
      ],
      'react/jsx-uses-react': 'warn',
      'react/jsx-uses-vars': 'warn',
      'react/no-danger-with-children': 'warn',
      'react/no-deprecated': 'warn',
      'react/no-direct-mutation-state': 'warn',
      'react/no-is-mounted': 'warn',
      'react/react-in-jsx-scope': 'error',
      'react/require-render-return': 'error',
      'react/style-prop-object': 'warn'
    }
  }
];
