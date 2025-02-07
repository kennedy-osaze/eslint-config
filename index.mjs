import eslint from "@eslint/js";
import prettierConfig from "eslint-config-prettier";
import pluginImportX from "eslint-plugin-import-x";
import pluginPromise from "eslint-plugin-promise";
import pluginSecurity from "eslint-plugin-security";
import pluginSonarjs from "eslint-plugin-sonarjs";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
    {
        ignores: ["eslint.config.mjs", "dist/**/*"],
    },
    eslint.configs.recommended,
    ...tseslint.configs.strictTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
    pluginSonarjs.configs.recommended,
    pluginSecurity.configs.recommended,
    pluginPromise.configs["flat/recommended"],
    pluginImportX.flatConfigs.recommended,
    pluginImportX.flatConfigs.typescript,
    prettierConfig,
    {
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.jest,
            },
            ecmaVersion: 2022,
            sourceType: "module",
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.url,
            },
        },
        settings: {
            "import-x/extensions": [".js", ".mjs", ".ts", ".d.ts"],
            "import-x/external-module-folders": [
                "node_modules",
                "node_modules/@types",
            ],
            "import-x/parsers": {
                "@typescript-eslint/parser": [".ts", ".d.ts"],
            },
            "import-x/resolver": {
                typescript: true,
                node: true,
            },
        },
        rules: {
            "array-callback-return": "error",
            complexity: ["error", 10],
            curly: ["error", "all"],
            "default-case-last": ["error"],
            "max-nested-callbacks": ["error", 5],
            "no-await-in-loop": "error",
            "no-caller": ["error"],
            "no-console": ["error"],
            "no-constructor-return": ["error"],
            "no-extra-bind": ["error"],
            "no-lone-blocks": ["error"],
            "no-loop-func": "off",
            "no-nested-ternary": "error",
            "no-new-wrappers": ["error"],
            "no-object-constructor": ["error"],
            "no-promise-executor-return": "error",
            "no-self-compare": ["error"],
            "no-throw-literal": ["error"],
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
            "prefer-const": [
                "error",
                {
                    destructuring: "all",
                    ignoreReadBeforeAssign: false
                },
            ],
            "prefer-promise-reject-errors": "error",
            "prefer-regex-literals": [
                "error",
                {
                    disallowRedundantWrapping: true
                },
            ],
            "require-atomic-updates": "error",
            "symbol-description": ["error"],

            "sonarjs/cognitive-complexity": ["error", 10],
            "sonarjs/arguments-usage": "error",
            "sonarjs/array-constructor": "error",
            "sonarjs/class-prototype": "error",
            "sonarjs/max-union-size": "error",
            "sonarjs/destructuring-assignment-syntax": "error",
            "sonarjs/nested-control-flow": "error",
            "sonarjs/no-built-in-override": "error",
            "sonarjs/no-collapsible-if": "warn",
            "sonarjs/no-for-in-iterable": "error",
            "sonarjs/no-function-declaration-in-block": "error",
            "sonarjs/no-nested-switch": "error",
            "sonarjs/no-reference-error": "error",
            "sonarjs/no-variable-usage-before-declaration": "error",
            "sonarjs/prefer-immediate-return": "warn",
            "sonarjs/prefer-object-literal": "error",
            "sonarjs/shorthand-property-grouping": "error",
            "sonarjs/values-not-convertible-to-numbers": "error",

            "@typescript-eslint/member-ordering": "error",
            "@typescript-eslint/promise-function-async": "error",
            "@typescript-eslint/no-unsafe-argument": "warn",
            "@typescript-eslint/no-meaningless-void-operator": "error",
            "@typescript-eslint/no-extraneous-class": [
                "error",
                {
                    allowWithDecorator: true
                },
            ],
            "@typescript-eslint/consistent-type-exports": [
                "error",
                { fixMixedExportsWithInlineTypeSpecifier: true },
            ],
            "@typescript-eslint/no-unnecessary-parameter-property-assignment": "error",
            "@typescript-eslint/no-unnecessary-qualifier": "error",
            "@typescript-eslint/no-useless-empty-export": "error",
            "@typescript-eslint/method-signature-style": "error",
            "@typescript-eslint/no-unsafe-type-assertion": "error",
            "@typescript-eslint/no-loop-func": "error",
            "@typescript-eslint/no-use-before-define": "error",
            "@typescript-eslint/consistent-type-imports": [
                "error",
                {
                    prefer: "type-imports",
                    disallowTypeAnnotations: true,
                    fixStyle: "inline-type-imports",
                },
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
            "import-x/extensions": [
                "error",
                "ignorePackages",
                {
                    js: "never",
                    mjs: "never",
                    ts: "never",
                },
            ],
            "import-x/no-extraneous-dependencies": "error",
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
    },
    {
        files: ["test/**/*.ts"],
        languageOptions: {
            globals: {
                ...globals.jest,
            },
        },
    },
    {
        files: ["**/*.js"],
        extends: [tseslint.configs.disableTypeChecked],
    }
);
