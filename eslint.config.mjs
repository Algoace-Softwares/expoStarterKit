import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import pluginReactNative from 'eslint-plugin-react-native';
import pluginExpo from 'eslint-plugin-expo';
import pluginPrettier from 'eslint-plugin-prettier';
import {defineConfig} from 'eslint/config';

export default defineConfig([
  {
    name: 'base-config',
    files: ['src/**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: globals.browser,
    },
    plugins: {
      js,
      '@typescript-eslint': tseslint.plugin,
      react: pluginReact,
      'react-native': pluginReactNative,
      expo: pluginExpo,
      prettier: pluginPrettier,
    },
    rules: {
      // Prettier
      'prettier/prettier': [
        'error',
        {
          printWidth: 120,
        },
      ],

      // TypeScript ESLint rules
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/no-require-imports': 'warn',
      '@typescript-eslint/no-empty-object-type': 'error',

      // Base ESLint
      'no-use-before-define': 'off',

      // React
      'react/prop-types': 'off',

      // React Native
      'react-native/no-unused-styles': 'error',
      'react-native/split-platform-components': 'error',
      'react-native/no-inline-styles': 'error',
      'react-native/no-color-literals': 'error',
      'react-native/no-raw-text': 'error',
      'react-native/no-single-element-style-arrays': 'error',

      // Style tweaks
      'comma-dangle': 'off',
      'no-global-assign': 'off',
      quotes: 'off',
      'space-before-function-paren': 'off',
    },
  },

  // Base configs
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
]);
