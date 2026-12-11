# @kennedy-osaze/eslint-config

Shared [ESLint](https://eslint.org/) flat config for [TypeScript](https://www.typescriptlang.org/) and JavaScript projects. It works for frontend (e.g. React, Vue) and backend (e.g. Express, NestJS) projects. The core config is framework-agnostic and works with any `moduleResolution`.

It combines these presets, with type-aware linting turned on for TypeScript files:

- `@eslint/js` recommended
- `typescript-eslint` strict-type-checked and stylistic-type-checked
- `eslint-plugin-sonarjs`, `eslint-plugin-security` and `eslint-plugin-promise` recommended
- `eslint-plugin-import-x` recommended and TypeScript
- `eslint-config-prettier`, which turns off formatting rules so Prettier can do the formatting

It lints `.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs` and `.cjs` files. JavaScript files are linted without type information. Vue files are opt-in: see [React and Vue](#react-and-vue).

## Requirements

- ESLint `^10.0.0`
- Node.js `^20.19.0 || ^22.13.0 || >=24`
- TypeScript `>=5.0.0 <6.1.0` (for TypeScript 7, see [TypeScript 7](#typescript-7))

## Install

```bash
pnpm add -D @kennedy-osaze/eslint-config eslint typescript
```

npm and yarn work too.

Your project needs a `tsconfig.json` that includes every TypeScript file you lint, including TypeScript config files such as `vite.config.ts` or `eslint.config.ts`. The config uses typescript-eslint's `projectService`, so each TypeScript file is checked against the nearest `tsconfig.json`. A file that no tsconfig includes fails with "was not found by the project service". See [Files outside your tsconfig](#files-outside-your-tsconfig).

## Usage

Create `eslint.config.mjs` in the project root:

```js
import config from "@kennedy-osaze/eslint-config";
import { defineConfig } from "eslint/config";

export default defineConfig(config, {
    languageOptions: {
        parserOptions: {
            tsconfigRootDir: import.meta.dirname,
        },
    },
    rules: {
        // your overrides
    },
});
```

Keep the `tsconfigRootDir` line. Without it, typescript-eslint uses the directory ESLint runs from. Running ESLint from a subdirectory (for example by an editor, or by lint-staged in a monorepo) then fails with "was not found by the project service".

Blocks you add after `config` override it. Use `files` to limit an override to some files:

```js
export default defineConfig(config, {
    files: ["src/legacy/**/*.ts"],
    rules: {
        "@typescript-eslint/no-explicit-any": "off",
    },
});
```

### `eslint.config.ts`

To write the config in TypeScript, install [`jiti`](https://github.com/unjs/jiti) `>=2.2.0` as a dev dependency and name the file `eslint.config.ts`. The package ships type declarations, so the import is typed. Keep `tsconfigRootDir: import.meta.dirname`, and add `eslint.config.ts` to your tsconfig's `include` (see below).

### Files outside your tsconfig

Every TypeScript file ESLint lints must be in a tsconfig. Many backend projects only include `src`, so root files such as `eslint.config.ts` or `vitest.config.ts` fail. Either add them to `include`:

```json
{
    "include": ["src", "*.config.ts"]
}
```

or let typescript-eslint lint them with a default project. This is slower, and it allows only a few files. Keep the `files` line: without it, this block turns type checking back on for JavaScript files, which then fail to parse.

```js
export default defineConfig(config, {
    files: ["**/*.{ts,mts,cts,tsx}"],
    languageOptions: {
        parserOptions: {
            projectService: {
                allowDefaultProject: ["*.config.ts"],
            },
            tsconfigRootDir: import.meta.dirname,
        },
    },
});
```

### CommonJS

`.cjs` files are parsed as CommonJS, and `require()` is allowed in them. If your package has no `"type": "module"` and its `.js` files are CommonJS, do the same for them:

```js
export default defineConfig(config, {
    files: ["**/*.js"],
    languageOptions: {
        sourceType: "commonjs",
    },
    rules: {
        "@typescript-eslint/no-require-imports": "off",
    },
});
```

### Browser and test globals

The config only defines Node.js globals. In TypeScript files this doesn't matter: the type checker knows the globals from your tsconfig's `lib` and `types`. JavaScript files need them declared for `no-undef`. Install the [`globals`](https://github.com/sindresorhus/globals) package as your own dev dependency (`pnpm add -D globals`). Under pnpm, the copy this package depends on can't be imported from your project.

For frontend JavaScript (for example `.js` and `.jsx` files in a React app), add browser globals:

```js
import config from "@kennedy-osaze/eslint-config";
import { defineConfig } from "eslint/config";
import globals from "globals";

export default defineConfig(config, {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: {
        globals: {
            ...globals.browser,
        },
    },
});
```

For test-runner globals such as `describe` and `it` in JavaScript test files:

```js
import config from "@kennedy-osaze/eslint-config";
import { defineConfig } from "eslint/config";
import globals from "globals";

export default defineConfig(config, {
    files: ["**/*.test.{js,mjs,cjs}", "**/*.spec.{js,mjs,cjs}"],
    languageOptions: {
        globals: {
            ...globals.vitest, // or globals.jest
        },
    },
});
```

TypeScript files take their globals from the type checker. Add the runner's types to `tsconfig.json`, for example `"types": ["vitest/globals"]` or `"types": ["jest"]`.

### Enforcing import extensions

`import-x/extensions` is off. The TypeScript compiler already requires the right style for your `moduleResolution` (`.js` extensions under `nodenext`, any style under `bundler`). To enforce a style anyway, turn the rule on yourself:

```js
export default defineConfig(config, {
    rules: {
        "import-x/extensions": ["error", "ignorePackages", { ts: "never", tsx: "never" }],
    },
});
```

### React and Vue

The config doesn't include framework plugins. Add the framework's own flat config after it:

- **React:** add the flat configs from [`eslint-plugin-react-hooks`](https://www.npmjs.com/package/eslint-plugin-react-hooks) (and optionally [`@eslint-react/eslint-plugin`](https://www.npmjs.com/package/@eslint-react/eslint-plugin)). JSX needs no extra setup: it is parsed in `.js` and `.jsx` files as well as `.tsx`.

- **Vue:** `config` doesn't lint `.vue` files. The `vue` export applies the shared rules, including type-aware ones, to single-file components with `<script lang="ts">`. Install `eslint-plugin-vue`, add `"src/**/*.vue"` to your tsconfig's `include`, and add `vue` after `config` and before eslint-plugin-vue's configs:

  ```js
  import config, { vue } from "@kennedy-osaze/eslint-config";
  import { defineConfig } from "eslint/config";
  import pluginVue from "eslint-plugin-vue";

  export default defineConfig(config, vue, pluginVue.configs["flat/recommended"], {
      languageOptions: {
          parserOptions: {
              tsconfigRootDir: import.meta.dirname,
          },
      },
  });
  ```

  eslint-plugin-vue's configs must come after `vue`, because they set vue-eslint-parser as the parser for `.vue` files. `vue` passes typescript-eslint's parser to it for the `<script>` block. Like TypeScript files, `.vue` files take their globals from the type checker, so declare them in a `.d.ts` file your tsconfig includes.

  If you format with Prettier, add `eslint-config-prettier/flat` after `pluginVue.configs[...]`. This turns off the Vue formatting rules, which the earlier copy inside this config cannot do.

### TypeScript 7

TypeScript 7 (the native Go compiler) has no JavaScript API, so typescript-eslint cannot load it. Keep TypeScript 6 installed as `typescript` for ESLint, and install TypeScript 7 next to it under another name:

```json
{
    "devDependencies": {
        "typescript": "npm:@typescript/typescript6@^6.0.2",
        "@typescript/native": "npm:typescript@^7.0.2"
    }
}
```

pnpm may then warn about an unmet optional peer `@typescript/native` from `@typescript-eslint/typescript-estree`. That peer only applies to typescript-eslint's experimental `tsgo` backend, which wants TypeScript 7.1 and is off unless you opt in. You can ignore the warning: ESLint keeps using TypeScript 6.

## Running ESLint

```bash
npx eslint .
npx eslint . --fix
```

The flat config picks the files to lint through its `files` patterns, so you don't need the `--ext` flag. `dist/` and `coverage/` folders are ignored.

## Migrating from 1.x

1. Upgrade to ESLint 10 and Node.js `^20.19.0 || ^22.13.0 || >=24`.
2. Wrap the export in `defineConfig(config, ...)` instead of spreading `...config` into an array. Spreading still works.
3. Remove `--ext` from your lint scripts.
4. Add `languageOptions.parserOptions.tsconfigRootDir: import.meta.dirname` to your config (see [Usage](#usage)).
5. If you relied on Jest globals in JavaScript files, add them as shown in [Browser and test globals](#browser-and-test-globals).
6. If you lint Vue files, add the `vue` export (see [React and Vue](#react-and-vue)). `config` no longer applies to `.vue` files on its own.
7. Your `eslint.config.*` file is now linted. Config files (`*.config.*`) may use `export default`. A TypeScript config file must be in your tsconfig (see [Files outside your tsconfig](#files-outside-your-tsconfig)).
8. If you imported a file inside the package, such as `@kennedy-osaze/eslint-config/index.mjs`, import `@kennedy-osaze/eslint-config` instead.
9. See [CHANGELOG.md](CHANGELOG.md) for the full list of rule changes.

## License

[MIT](LICENSE)
