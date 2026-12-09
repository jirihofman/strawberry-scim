const js = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const cypress = require('eslint-plugin-cypress/flat');
const react = require('eslint-plugin-react');
const globals = require('globals');

module.exports = defineConfig([
    { ignores: ['**/.*'] },
    {
        files: ['**/*.{js,jsx}'],
        extends: [js.configs.recommended, react.configs.flat.recommended, cypress.configs.recommended],
        languageOptions: {
            ecmaVersion: 2018,
            sourceType: 'module',
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            'indent': ['error', 4, { 'SwitchCase': 1 }],
            'space-before-function-paren': ['error', 'never'],
            'no-console': ['error', { 'allow': ['warn', 'error'] }],
            'object-curly-spacing': ['error', 'always', { 'objectsInObjects': false }],
            'no-constant-condition': ['off'],
            'no-undef': ['error'],
            'no-unused-vars': ['error', { caughtErrors: 'none' }],
            'quotes': ['error', 'single', { 'avoidEscape': true }],
            semi: [2, 'always'],
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
    },
]);
