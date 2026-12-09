import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist', 'public/mockServiceWorker.js']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      prettier, // turns off ESLint rules that clash with Prettier formatting
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // The router file is config, not a component, so fast-refresh rules do not apply
    files: ['src/routes/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
]);
