# Changelog

## 2.0.0

### Breaking changes

- **New minimum versions.** ESLint `^10.0.0`, Node.js `^20.19.0 || ^22.13.0 || >=24`, TypeScript `>=5.0.0 <6.1.0`. ESLint 9 reached end of life on 2026-08-06.
- **Built with ESLint's `defineConfig()`.** `tseslint.config()` is deprecated. The default export is still a `Linter.Config[]`, and every block is named `kennedy-osaze/*`.
- **Set `tsconfigRootDir` in your own config.** 1.x set it to a `file://` URL, which typescript-eslint 8.41+ rejects, so typed linting failed. A shared package can't know your project's directory, so it no longer sets the option. Add `languageOptions.parserOptions.tsconfigRootDir: import.meta.dirname` to your `eslint.config.*`. Without it, running ESLint from a subdirectory fails with "was not found by the project service".
- **Jest globals removed.** Only Node.js globals are defined, and the `test/**/*.ts` block is gone. Add test globals in your own config (see the README).
- **`eslint.config.mjs` is linted.** It was ignored in 1.x. Files named `*.config.*` may now use `export default`.
- **`dist/` and `coverage/` are ignored at any depth** (`**/dist/`, `**/coverage/`). 1.x ignored only the root `dist/`.
- **JavaScript files** (`.js`, `.jsx`, `.mjs`, `.cjs`) are linted without type information. 1.x only did this for `.js`.
- **Every block has a `files` pattern.** The shared rules apply to `.js`, `.jsx`, `.mjs`, `.cjs`, `.ts`, `.tsx`, `.mts` and `.cts`. In 1.x, blocks without `files` also applied to any other extension another config added, such as `.svelte` or `.astro`. Vue files are opt-in through the new `vue` export (see below).
- **Deep imports are blocked.** `package.json` now has an `exports` map, so only `@kennedy-osaze/eslint-config` and `@kennedy-osaze/eslint-config/package.json` can be imported. Replace imports such as `@kennedy-osaze/eslint-config/index.mjs` with the package name.

### Rule changes

Added (all `"error"`, so code that passed 1.x may now fail):

- `eqeqeq` with `{ null: "ignore" }`. `== null` is still allowed, to check for `null` and `undefined` together.
- `no-template-curly-in-string`. Catches `"Hello ${name}"` written with plain quotes instead of backticks.
- `no-sequences` with `{ allowInParentheses: false }`. The comma operator is reported even inside parentheses. `for` loop headers are still allowed.
- `guard-for-in`. Use `Object.entries()`/`Object.keys()`, or add an `Object.hasOwn()` check.
- `no-multi-assign`. Reports chained assignments such as `a = b = 0`.
- `@typescript-eslint/switch-exhaustiveness-check`. A `switch` on a union or enum must handle every member. Needs type information, so it only runs on TypeScript files (and Vue files, with the `vue` config).
- `import-x/no-useless-path-segments`. Reports paths like `./../shared/math.js` that should be `../shared/math.js`. `index` imports are still allowed, because `nodenext` requires them.

Added for JavaScript files only. On TypeScript files, typescript-eslint's type-aware versions already run, but `disableTypeChecked` turns those off for JavaScript and left no rule in their place:

- `dot-notation`, `no-implied-eval`, `require-await`

Removed:

- `@typescript-eslint/no-loop-func`. It is deprecated. Core `no-loop-func` is now `"error"` (it was `"off"`).
- `@typescript-eslint/no-meaningless-void-operator`. strict-type-checked already enables it.
- `import-x/extensions`. The TypeScript compiler already enforces the right style for each `moduleResolution`, and the 1.x setting broke `nodenext` projects such as NestJS. The README shows how to turn it back on.
- `sonarjs/no-variable-usage-before-declaration`. Duplicate of `@typescript-eslint/no-use-before-define`.
- `sonarjs/no-reference-error`. Duplicate of core `no-undef` on JavaScript. TypeScript reports undefined names itself.
- `sonarjs/array-constructor`. Duplicate of `@typescript-eslint/no-array-constructor`, which is on for TypeScript and JavaScript files.
- `sonarjs/no-for-in-iterable`. Duplicate of `@typescript-eslint/no-for-in-array`. Both need type information, so both only run on TypeScript files.

Kept: `sonarjs/arguments-usage`. Its counterpart, `prefer-rest-params`, is only on for TypeScript files, so removing it would lose coverage on JavaScript.

Moved to JavaScript files only:

- `no-throw-literal` and `prefer-promise-reject-errors`. On TypeScript files, the type-aware `@typescript-eslint/only-throw-error` and `@typescript-eslint/prefer-promise-reject-errors` replace them.

Turned off for `.cjs` files only:

- `@typescript-eslint/no-require-imports`. `require()` is the normal way to import in CommonJS.

Turned off for TypeScript files (and Vue files, with the `vue` config) only, because the TypeScript compiler already performs these checks:

- `import-x/no-unresolved`, `import-x/namespace`, `import-x/default`, `import-x/no-named-as-default-member`

Changed:

- `@typescript-eslint/consistent-type-definitions` is `"off"`.
- `@typescript-eslint/method-signature-style` is no longer set.
- `prefer-const` and `@typescript-eslint/consistent-type-imports` now list only the options that differ from the defaults. Their behavior is unchanged.
- `curly` stays at `["error", "all"]`. It is set after `eslint-config-prettier`, which turns it off.

### Added

- **`vue` named export** for Vue single-file components with `<script lang="ts">`. It applies the shared rules, including type-aware ones, to `.vue` files. It also turns off the core rules that typescript-eslint turns off for TypeScript (such as `no-undef` and `no-redeclare`, which misreport declared globals and function overloads) and `import-x/no-default-export`, because Options API components default-export `defineComponent()`. See the README.

### Other changes

- `.cjs` files are parsed with `sourceType: "commonjs"`. 1.x parsed them as ES modules.
- Import resolution uses `import-x/resolver-next` with `eslint-import-resolver-typescript` 4 and import-x's built-in Node resolver. `./file.js` imports resolve to `./file.ts` sources.
- The package ships `index.d.mts`, so `eslint.config.ts` files get types.
- `package.json` now has `exports`, `files` and `engines`. `main` and `types` are kept for tools that don't read `exports`.
- The README has recipes for browser globals, Vue, CommonJS `.js` files, and TypeScript files outside your tsconfig.
- Dependencies upgraded: `@eslint/js` 10, `eslint-import-resolver-typescript` 4, `eslint-plugin-security` 4, `eslint-plugin-sonarjs` 4, `globals` 17, `typescript-eslint` 8.75, `eslint-plugin-import-x` 4.19, `eslint-plugin-promise` 7.3, `eslint-config-prettier` 10.2.

## 1.0.0

- Initial release.
