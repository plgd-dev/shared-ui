// ESLint flat config.
//
// Port of the former .eslintrc.js (itself derived from eslint-config-react-app,
// https://github.com/facebook/create-react-app/tree/main/packages/eslint-config-react-app).
// We only use "warn" level for most potential problems; `--max-warnings 0` in the lint
// scripts still makes `npm run lint` fail on them.
import { createRequire } from 'node:module'

import globals from 'globals'
import tseslint from 'typescript-eslint'
import importPlugin from 'eslint-plugin-import'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import jest from 'eslint-plugin-jest'
import testingLibrary from 'eslint-plugin-testing-library'
import storybook from 'eslint-plugin-storybook'
import prettierConfig from 'eslint-config-prettier'
import prettierPlugin from 'eslint-plugin-prettier'

const require = createRequire(import.meta.url)

// The ESLint browser environment defines all browser globals as valid,
// even though most people don't know some of them exist (e.g. `name` or `status`).
// This is dangerous as it hides accidentally undefined variables.
// We blacklist the globals that we deem potentially confusing.
// To use them, explicitly reference them, e.g. `window.name` or `window.status`.
const restrictedGlobals = require('confusing-browser-globals')

export default tseslint.config(
    {
        ignores: [
            'build/**',
            'node_modules/**',
            'storybook-static/**',
            'src/react-app-env.d.ts',
            'src/declarations.d.ts',
            'src/components/Atomic/Icon/components/**',
        ],
    },
    prettierConfig,
    {
        files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
        plugins: {
            import: importPlugin,
            'jsx-a11y': jsxA11y,
            react,
            'react-hooks': reactHooks,
            '@typescript-eslint': tseslint.plugin,
            prettier: prettierPlugin,
        },
        languageOptions: {
            parser: tseslint.parser,
            ecmaVersion: 2018,
            sourceType: 'module',
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: {
                ...globals.browser,
                ...globals.commonjs,
                ...globals.es2015,
                ...globals.jest,
                ...globals.node,
            },
        },
        linterOptions: {
            // keep the ESLint 8 behaviour
            reportUnusedDisableDirectives: 'off',
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
        rules: {
            // http://eslint.org/docs/rules/
            'array-callback-return': 'warn',
            'default-case': ['warn', { commentPattern: '^no default$' }],
            'dot-location': ['warn', 'property'],
            eqeqeq: ['warn', 'smart'],
            'new-parens': 'warn',
            'no-array-constructor': 'warn',
            'no-caller': 'warn',
            'no-cond-assign': ['warn', 'always'],
            'no-const-assign': 'warn',
            'no-control-regex': 'warn',
            'no-delete-var': 'warn',
            'no-dupe-args': 'warn',
            'no-dupe-class-members': 'warn',
            'no-dupe-keys': 'warn',
            'no-duplicate-case': 'warn',
            'no-empty-character-class': 'warn',
            'no-empty-pattern': 'warn',
            'no-eval': 'warn',
            'no-ex-assign': 'warn',
            'no-extend-native': 'warn',
            'no-extra-bind': 'warn',
            'no-extra-label': 'warn',
            'no-fallthrough': 'warn',
            'no-func-assign': 'warn',
            'no-implied-eval': 'warn',
            'no-invalid-regexp': 'warn',
            'no-iterator': 'warn',
            'no-label-var': 'warn',
            'no-labels': ['warn', { allowLoop: true, allowSwitch: false }],
            'no-lone-blocks': 'warn',
            'no-loop-func': 'warn',
            'no-mixed-operators': [
                'warn',
                {
                    groups: [
                        ['&', '|', '^', '~', '<<', '>>', '>>>'],
                        ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
                        ['&&', '||'],
                        ['in', 'instanceof'],
                    ],
                    allowSamePrecedence: false,
                },
            ],
            'no-multi-str': 'warn',
            // replacements of the removed/deprecated no-native-reassign, no-negated-in-lhs,
            // no-new-object and no-new-symbol rules
            'no-global-assign': 'warn',
            'no-unsafe-negation': 'warn',
            'no-new-func': 'warn',
            'no-object-constructor': 'warn',
            'no-new-native-nonconstructor': 'warn',
            'no-new-wrappers': 'warn',
            'no-obj-calls': 'warn',
            'no-octal': 'warn',
            'no-octal-escape': 'warn',
            'no-redeclare': 'warn',
            'no-regex-spaces': 'warn',
            'no-restricted-syntax': ['warn', 'WithStatement'],
            'no-script-url': 'warn',
            'no-self-assign': 'warn',
            'no-self-compare': 'warn',
            'no-sequences': 'warn',
            'no-shadow-restricted-names': 'warn',
            'no-sparse-arrays': 'warn',
            'no-template-curly-in-string': 'warn',
            'no-this-before-super': 'warn',
            'no-throw-literal': 'warn',
            'no-undef': 'error',
            'no-restricted-globals': ['error'].concat(restrictedGlobals),
            'no-unexpected-multiline': 'warn',
            'no-unreachable': 'warn',
            'no-unused-expressions': ['warn', { allowShortCircuit: true, allowTernary: true, allowTaggedTemplates: true }],
            'no-unused-labels': 'warn',
            'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
            'no-use-before-define': ['warn', { functions: false, classes: false, variables: false }],
            'no-useless-computed-key': 'warn',
            'no-useless-concat': 'warn',
            'no-useless-constructor': 'warn',
            'no-useless-escape': 'warn',
            'no-useless-rename': ['warn', { ignoreDestructuring: false, ignoreImport: false, ignoreExport: false }],
            'no-with': 'warn',
            'no-whitespace-before-property': 'warn',
            'react-hooks/exhaustive-deps': 'warn',
            'require-yield': 'warn',
            'rest-spread-spacing': ['warn', 'never'],
            strict: ['warn', 'never'],
            'unicode-bom': ['warn', 'never'],
            'use-isnan': 'warn',
            'valid-typeof': 'warn',
            'no-restricted-properties': [
                'error',
                {
                    object: 'require',
                    property: 'ensure',
                    message: 'Please use import() instead. More info: https://facebook.github.io/create-react-app/docs/code-splitting',
                },
                {
                    object: 'System',
                    property: 'import',
                    message: 'Please use import() instead. More info: https://facebook.github.io/create-react-app/docs/code-splitting',
                },
            ],
            'getter-return': 'warn',

            // https://github.com/import-js/eslint-plugin-import/tree/main/docs/rules
            'import/first': 'error',
            'import/no-amd': 'error',
            // we use !!snip-loader! in presenter to display snippets code
            // 'import/no-webpack-loader-syntax': 'error',

            // https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules
            'react/forbid-foreign-prop-types': ['warn', { allowInPropTypes: true }],
            'react/jsx-curly-brace-presence': ['warn', { props: 'never', children: 'ignore' }],
            'react/jsx-no-comment-textnodes': 'warn',
            'react/jsx-no-duplicate-props': 'warn',
            'react/jsx-no-target-blank': 'warn',
            'react/jsx-no-undef': 'error',
            'react/jsx-pascal-case': ['warn', { allowAllCaps: true, ignore: [] }],
            'react/jsx-uses-react': 'warn',
            'react/jsx-uses-vars': 'warn',
            'react/jsx-sort-props': ['warn', { shorthandFirst: true }],
            'react/no-danger-with-children': 'warn',
            // Disabled because of undesirable warnings
            // See https://github.com/facebook/create-react-app/issues/5204 for
            // blockers until its re-enabled
            // 'react/no-deprecated': 'warn',
            'react/no-direct-mutation-state': 'warn',
            'react/no-is-mounted': 'warn',
            'react/no-typos': 'error',
            'react/react-in-jsx-scope': 'off',
            'react/require-render-return': 'error',
            // Disabled because Tooltip uses style property
            // 'react/style-prop-object': 'warn',

            // https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/main/docs/rules
            'jsx-a11y/alt-text': 'warn',
            'jsx-a11y/anchor-has-content': 'warn',
            'jsx-a11y/aria-activedescendant-has-tabindex': 'warn',
            'jsx-a11y/aria-props': 'warn',
            'jsx-a11y/aria-proptypes': 'warn',
            'jsx-a11y/aria-role': ['warn', { ignoreNonDOM: true }],
            'jsx-a11y/aria-unsupported-elements': 'warn',
            'jsx-a11y/heading-has-content': 'warn',
            'jsx-a11y/iframe-has-title': 'warn',
            'jsx-a11y/img-redundant-alt': 'warn',
            'jsx-a11y/no-access-key': 'warn',
            'jsx-a11y/no-distracting-elements': 'warn',
            'jsx-a11y/no-redundant-roles': 'warn',
            'jsx-a11y/role-has-required-aria-props': 'warn',
            'jsx-a11y/role-supports-aria-props': 'warn',
            'jsx-a11y/scope': 'warn',

            // https://github.com/facebook/react/tree/main/packages/eslint-plugin-react-hooks
            'react-hooks/rules-of-hooks': 'error',

            // custom rules
            // https://standardjs.com/rules.html
            'no-duplicate-imports': 'warn',
            'no-extra-boolean-cast': 'warn',
            'no-inner-declarations': 'warn',
            'no-irregular-whitespace': 'warn',
            'no-path-concat': 'warn',
            'spaced-comment': 'warn',
            yoda: 'warn',
            // 'camelcase': 'warn',  Can't be used until we will have UNSAFE_* methods
            'no-tabs': 'warn',

            // Prettier
            'prettier/prettier': ['error', { singleQuote: true }],
        },
    },
    {
        files: ['**/*.ts', '**/*.tsx'],
        languageOptions: {
            parserOptions: {
                warnOnUnsupportedTypeScriptVersion: true,
            },
        },
        // If adding a typescript-eslint version of an existing ESLint rule,
        // make sure to disable the ESLint rule here.
        rules: {
            // TypeScript's `noFallthroughCasesInSwitch` option is more robust (#6906)
            'default-case': 'off',
            // 'tsc' already handles this (https://github.com/typescript-eslint/typescript-eslint/issues/291)
            'no-dupe-class-members': 'off',
            // 'tsc' already handles this (https://github.com/typescript-eslint/typescript-eslint/issues/477)
            'no-undef': 'off',
            // Add TypeScript specific rules (and turn off ESLint equivalents)
            '@typescript-eslint/consistent-type-assertions': 'warn',
            'no-array-constructor': 'off',
            '@typescript-eslint/no-array-constructor': 'warn',
            'no-redeclare': 'off',
            '@typescript-eslint/no-redeclare': 'warn',
            'no-use-before-define': 'off',
            '@typescript-eslint/no-use-before-define': [
                'warn',
                {
                    functions: false,
                    classes: false,
                    variables: false,
                    typedefs: false,
                },
            ],
            'no-unused-expressions': 'off',
            '@typescript-eslint/no-unused-expressions': [
                'error',
                {
                    allowShortCircuit: true,
                    allowTernary: true,
                    allowTaggedTemplates: true,
                },
            ],
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    args: 'none',
                    caughtErrors: 'none',
                    ignoreRestSiblings: true,
                },
            ],
            'no-useless-constructor': 'off',
            '@typescript-eslint/no-useless-constructor': 'warn',
        },
    },
    // Jest + Testing Library rules for test files
    {
        files: ['**/*.test.{js,jsx,ts,tsx}', '**/__tests__/**/*.{js,jsx,ts,tsx}'],
        ...jest.configs['flat/recommended'],
    },
    {
        files: ['**/*.test.{js,jsx,ts,tsx}', '**/__tests__/**/*.{js,jsx,ts,tsx}'],
        ...testingLibrary.configs['flat/react'],
    },
    {
        // The former .eslintrc.js did not enable any jest / testing-library rules. These ones
        // would require rewriting many existing tests (or renaming snapshot keys), so they stay
        // off for now; all other recommended rules of both plugins are enforced.
        files: ['**/*.test.{js,jsx,ts,tsx}', '**/__tests__/**/*.{js,jsx,ts,tsx}'],
        rules: {
            'jest/no-commented-out-tests': 'off',
            'jest/no-export': 'off',
            'jest/no-identical-title': 'off',
            'testing-library/no-container': 'off',
            'testing-library/no-node-access': 'off',
            'testing-library/no-wait-for-multiple-assertions': 'off',
            'testing-library/no-wait-for-snapshot': 'off',
            'testing-library/prefer-screen-queries': 'off',
        },
    },
    ...storybook.configs['flat/recommended'],
    {
        files: ['**/*.stories.@(ts|tsx|js|jsx|mjs|cjs)'],
        rules: {
            'storybook/hierarchy-separator': 'error',
            'storybook/default-exports': 'off',
        },
    }
)
