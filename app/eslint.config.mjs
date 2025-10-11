import { FlatCompat } from '@eslint/eslintrc';
import stylistic from '@stylistic/eslint-plugin';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: ['.next', 'node_modules', 'src/lib/graphql/sdk.ts'],
  },
  {
    ...sonarjs.configs.recommended,
    rules: {
      ...sonarjs.configs.recommended.rules,
      'sonarjs/concise-regex': 'off',
      'sonarjs/cognitive-complexity': 'off',
      'sonarjs/no-empty-collection': 'warn',
      'sonarjs/no-commented-code': 'warn',
      'sonarjs/no-ignored-exceptions': 'off',
      'sonarjs/todo-tag': 'off',
      'sonarjs/void-use': 'off',
    },
  },
  {
    plugins: {
      unicorn,
    },
    rules: {
      'unicorn/better-regex': 'warn',
      'unicorn/consistent-destructuring': 'warn',
      'unicorn/consistent-function-scoping': 'warn',
      'unicorn/expiring-todo-comments': 'warn',
      'unicorn/no-array-for-each': 'warn',
      'unicorn/no-lonely-if': 'warn',
      'unicorn/no-nested-ternary': 'warn',
      'unicorn/no-negated-condition': 'off',
      'unicorn/no-useless-spread': 'warn',
      'unicorn/prefer-date-now': 'warn',
      'unicorn/prefer-spread': 'warn',
      'unicorn/filename-case': [
        'error',
        {
          cases: {
            kebabCase: true,
            pascalCase: true,
            camelCase: true,
          },
          ignore: ['^\\.eslintrc\\.c?js$'],
        },
      ],
    },
  },
  {
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/padding-line-between-statements': [
        'error',
        {
          blankLine: 'always',
          prev: 'directive',
          next: '*',
        },
      ],
    },
  },
  ...compat.config({
    extends: ['next/core-web-vitals', 'next/typescript', 'prettier'],
    rules: {
      'no-console': 'warn',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  }),
];
export default eslintConfig;
