import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import { createNodeResolver, flatConfigs as importXConfigs } from "eslint-plugin-import-x";
import promise from "eslint-plugin-promise";
import security from "eslint-plugin-security";
import { configs as sonarjsConfigs } from "eslint-plugin-sonarjs";
import globals from "globals";
import { configs as tseslintConfigs, parser as tseslintParser } from "typescript-eslint";

const VUE_FILES = ["**/*.vue"];

// The TypeScript compiler already performs these checks.
const typescriptRules = {
    "import-x/no-unresolved": "off",
    "import-x/namespace": "off",
    "import-x/default": "off",
    "import-x/no-named-as-default-member": "off",
};

// Presets, options and rules shared by `config` and `vue`. Each adds its own name and files.
const shared = {
    extends: [
        js.configs.recommended,
        tseslintConfigs.strictTypeChecked,
        tseslintConfigs.stylisticTypeChecked,
        sonarjsConfigs.recommended,
        security.configs.recommended,
        promise.configs["flat/recommended"],
        importXConfigs.recommended,
        importXConfigs.typescript,
        prettier,
    ],
    languageOptions: {
        globals: {
            ...globals.node,
        },
        parserOptions: {
            projectService: true,
        },
    },
    settings: {
        "import-x/resolver-next": [
            createTypeScriptImportResolver(),
            createNodeResolver(),
        ],
    },
    rules: {
        "array-callback-return": "error",
        complexity: ["error", 10],
        curly: ["error", "all"],
        "default-case-last": ["error"],
        eqeqeq: ["error", "always", { null: "ignore" }],
        "guard-for-in": "error",
        "max-nested-callbacks": ["error", 5],
        "no-await-in-loop": "error",
        "no-caller": ["error"],
        "no-console": ["error"],
        "no-constructor-return": ["error"],
        "no-extra-bind": ["error"],
        "no-lone-blocks": ["error"],
        "no-loop-func": "error",
        "no-multi-assign": "error",
        "no-nested-ternary": "error",
        "no-new-wrappers": ["error"],
        "no-object-constructor": ["error"],
        "no-promise-executor-return": "error",
        "no-self-compare": ["error"],
        "no-sequences": ["error", { allowInParentheses: false }],
        "no-template-curly-in-string": "error",
        "no-unmodified-loop-condition": ["error"],
        "no-unneeded-ternary": ["error", { defaultAssignment: false }],
        "no-unreachable-loop": ["error"],
        "no-useless-call": ["error"],
        "no-useless-computed-key": ["error"],
        "no-useless-rename": ["error"],
        "no-useless-return": ["error"],
        "no-use-before-define": "off",
        "no-var": ["error"],
        "object-shorthand": ["warn", "properties"],
        "prefer-const": ["error", { destructuring: "all" }],
        "prefer-regex-literals": [
            "error",
            {
                disallowRedundantWrapping: true,
            },
        ],
        "require-atomic-updates": "error",
        "symbol-description": ["error"],

        "sonarjs/cognitive-complexity": ["error", 10],
        "sonarjs/arguments-usage": "error",
        "sonarjs/class-prototype": "error",
        "sonarjs/max-union-size": "error",
        "sonarjs/destructuring-assignment-syntax": "error",
        "sonarjs/nested-control-flow": "error",
        "sonarjs/no-built-in-override": "error",
        "sonarjs/no-collapsible-if": "warn",
        "sonarjs/no-function-declaration-in-block": "error",
        "sonarjs/no-nested-switch": "error",
        "sonarjs/prefer-immediate-return": "warn",
        "sonarjs/prefer-object-literal": "error",
        "sonarjs/shorthand-property-grouping": "error",
        "sonarjs/values-not-convertible-to-numbers": "error",

        "@typescript-eslint/consistent-type-definitions": "off",
        "@typescript-eslint/member-ordering": "error",
        "@typescript-eslint/promise-function-async": "error",
        "@typescript-eslint/no-unsafe-argument": "warn",
        "@typescript-eslint/no-extraneous-class": [
            "error",
            {
                allowWithDecorator: true,
            },
        ],
        "@typescript-eslint/consistent-type-exports": [
            "error",
            { fixMixedExportsWithInlineTypeSpecifier: true },
        ],
        "@typescript-eslint/no-unnecessary-parameter-property-assignment": "error",
        "@typescript-eslint/no-unnecessary-qualifier": "error",
        "@typescript-eslint/no-useless-empty-export": "error",
        "@typescript-eslint/no-unsafe-type-assertion": "error",
        "@typescript-eslint/no-use-before-define": "error",
        "@typescript-eslint/switch-exhaustiveness-check": "error",
        "@typescript-eslint/consistent-type-imports": [
            "error",
            { fixStyle: "inline-type-imports" },
        ],
        "@typescript-eslint/naming-convention": [
            "error",
            {
                selector: ["variable"],
                format: ["camelCase", "UPPER_CASE", "PascalCase"],
            },
            {
                selector: ["function"],
                format: ["camelCase", "PascalCase"],
            },
            {
                selector: "typeLike",
                format: ["PascalCase"],
            },
        ],

        "import-x/no-empty-named-blocks": "error",
        "import-x/no-import-module-exports": "error",
        "import-x/no-absolute-path": "error",
        "import-x/exports-last": "error",
        "import-x/first": "error",
        "import-x/newline-after-import": "error",
        "import-x/no-anonymous-default-export": "error",
        "import-x/no-default-export": "error",
        "import-x/no-duplicates": "error",
        "import-x/no-named-default": "error",
        "import-x/no-extraneous-dependencies": "error",
        "import-x/no-useless-path-segments": "error",
        "import-x/order": [
            "error",
            {
                alphabetize: { order: "asc", caseInsensitive: true },
                "newlines-between": "always",
                groups: [
                    "builtin",
                    "external",
                    "internal",
                    "parent",
                    "sibling",
                    "index",
                ],
                pathGroups: [
                    {
                        pattern: "@/**",
                        group: "internal",
                        position: "before",
                    },
                ],
                distinctGroup: false,
                pathGroupsExcludedImportTypes: ["@/**"],
                warnOnUnassignedImports: true,
            },
        ],

        "promise/no-callback-in-promise": "error",
        "promise/no-multiple-resolved": "error",
        "promise/prefer-await-to-then": ["error", { strict: true }],
    },
};

const config = defineConfig(
    globalIgnores(["**/dist/", "**/coverage/"], "kennedy-osaze/ignores"),
    {
        name: "kennedy-osaze/base",
        files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
        ...shared,
    },
    {
        name: "kennedy-osaze/typescript",
        files: ["**/*.{ts,mts,cts,tsx}"],
        rules: typescriptRules,
    },
    {
        name: "kennedy-osaze/javascript",
        files: ["**/*.{js,mjs,cjs,jsx}"],
        extends: [tseslintConfigs.disableTypeChecked],
        // Core versions of type-aware rules that disableTypeChecked turns off.
        rules: {
            "dot-notation": "error",
            "no-implied-eval": "error",
            "no-throw-literal": "error",
            "prefer-promise-reject-errors": "error",
            "require-await": "error",
        },
    },
    {
        name: "kennedy-osaze/commonjs",
        files: ["**/*.cjs"],
        languageOptions: {
            sourceType: "commonjs",
        },
        rules: {
            "@typescript-eslint/no-require-imports": "off",
        },
    },
    {
        name: "kennedy-osaze/config-files",
        files: ["**/*.config.{js,mjs,cjs,ts,mts,cts}"],
        rules: {
            "import-x/no-default-export": "off",
        },
    },
);

/**
 * Opt-in config for Vue single-file components with `<script lang="ts">`.
 * Add it after `config` and before eslint-plugin-vue's configs, so that
 * vue-eslint-parser stays the file parser.
 */
export const vue = defineConfig(
    {
        name: "kennedy-osaze/vue",
        files: VUE_FILES,
        ...shared,
    },
    {
        name: "kennedy-osaze/vue-typescript",
        files: VUE_FILES,
        languageOptions: {
            parserOptions: {
                parser: tseslintParser,
                extraFileExtensions: [".vue"],
            },
        },
        rules: {
            // typescript-eslint/eslint-recommended only matches .ts files, so it can't be extended here.
            ...tseslintConfigs.eslintRecommended.rules,
            ...typescriptRules,
            // Options API components default-export defineComponent().
            "import-x/no-default-export": "off",
        },
    },
);

// eslint-disable-next-line import-x/no-default-export -- shareable configs must default-export
export default config;
