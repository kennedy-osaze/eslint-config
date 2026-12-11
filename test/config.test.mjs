import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { ESLint } from "eslint";

const fixtureDir = fileURLToPath(new URL("fixtures/consumer/", import.meta.url));
const eslint = new ESLint({ cwd: fixtureDir });
const vueFixtureDir = fileURLToPath(new URL("fixtures/vue/", import.meta.url));
const vueEslint = new ESLint({ cwd: vueFixtureDir });
const eslintBin = fileURLToPath(new URL("../node_modules/eslint/bin/eslint.js", import.meta.url));

const SEVERITIES = new Map([
    ["off", 0],
    ["warn", 1],
    ["error", 2],
]);

const VALID_FILES = [
    "eslint.config.mjs",
    "vite.config.ts",
    "src/valid/index.ts",
    "src/valid/module.mts",
    "src/valid/legacy.cts",
    "src/valid/component.tsx",
    "src/valid/jsx.d.ts",
    "src/valid/greeting.jsx",
    "src/valid/script.js",
    "src/valid/script.cjs",
];

const INVALID_EXPECTATIONS = [
    ["floating-promise.ts", ["@typescript-eslint/no-floating-promises"]],
    ["import-order.ts", ["import-x/order"]],
    ["curly.ts", ["curly"]],
    ["default-export.ts", ["import-x/no-default-export"]],
    ["loop-func.ts", ["no-loop-func"]],
    ["then-chain.ts", ["promise/prefer-await-to-then"]],
    ["caught-error.ts", ["preserve-caught-error"]],
    ["named-as-default.ts", ["import-x/no-named-as-default"]],
    ["throw-literal.js", ["no-throw-literal"]],
    ["eqeqeq.ts", ["eqeqeq"]],
    ["template-curly.ts", ["no-template-curly-in-string"]],
    ["sequences.ts", ["no-sequences"]],
    ["guard-for-in.ts", ["guard-for-in"]],
    ["switch-exhaustiveness.ts", ["@typescript-eslint/switch-exhaustiveness-check"]],
    ["useless-path-segments.ts", ["import-x/no-useless-path-segments"]],
    ["multi-assign.ts", ["no-multi-assign"]],
    ["js-core-rules.js", ["dot-notation", "no-implied-eval", "require-await"]],
];

// Core rules on JavaScript files only; type-aware equivalents cover TypeScript.
const JS_ONLY_RULES = [
    "dot-notation",
    "no-implied-eval",
    "no-throw-literal",
    "prefer-promise-reject-errors",
    "require-await",
];

const TS_DISABLED_RULES = [
    ...JS_ONLY_RULES,
    "import-x/extensions",
    "sonarjs/no-reference-error",
    "sonarjs/no-variable-usage-before-declaration",
    "import-x/no-unresolved",
    "import-x/namespace",
];

async function lint(rel, linter = eslint) {
    const [result] = await linter.lintFiles([rel]);

    return result;
}

function severity(entry) {
    const level = Array.isArray(entry) ? entry[0] : entry;

    if (level === undefined) {
        return undefined;
    }

    return typeof level === "number" ? level : SEVERITIES.get(level);
}

async function resolvedConfig(rel, linter = eslint) {
    const config = await linter.calculateConfigForFile(rel);

    return { config, rules: new Map(Object.entries(config.rules ?? {})) };
}

function describeMessages(messages) {
    return messages.map((m) => `${String(m.ruleId)}: ${m.message}`).join("\n");
}

test("valid fixtures report no problems", async () => {
    const results = await Promise.all(VALID_FILES.map((file) => lint(file)));

    for (const [index, result] of results.entries()) {
        assert.deepEqual(
            result.messages,
            [],
            `${VALID_FILES.at(index)}:\n${describeMessages(result.messages)}`,
        );
    }
});

test("invalid fixtures report expected rules", async () => {
    const results = await Promise.all(
        INVALID_EXPECTATIONS.map(([file]) => lint(`src/invalid/${file}`)),
    );

    for (const [index, result] of results.entries()) {
        const [file, expected] = INVALID_EXPECTATIONS.at(index);
        const ruleIds = result.messages.map((m) => m.ruleId);
        const details = `${file}:\n${describeMessages(result.messages)}`;

        for (const ruleId of expected) {
            assert.ok(ruleIds.includes(ruleId), `expected ${ruleId} in ${details}`);
        }

        assert.ok(
            result.messages.every((m) => m.fatal !== true && m.ruleId !== null),
            `fatal or rule-less message in ${details}`,
        );
        assert.ok(
            result.messages.every((m) => !m.message.includes("Parse errors in imported module")),
            `import parse error in ${details}`,
        );
    }
});

test("TS files resolve the intended rules", async () => {
    const { config, rules } = await resolvedConfig("src/valid/index.ts");

    for (const rule of TS_DISABLED_RULES) {
        assert.ok(
            [0, undefined].includes(severity(rules.get(rule))),
            `${rule} should be off, got ${JSON.stringify(rules.get(rule))}`,
        );
    }

    assert.equal(rules.get("@typescript-eslint/no-loop-func"), undefined);
    assert.deepEqual(rules.get("curly"), [2, "all"]);
    assert.equal(severity(rules.get("@typescript-eslint/only-throw-error")), 2);

    for (const rule of [
        "@typescript-eslint/dot-notation",
        "@typescript-eslint/no-implied-eval",
        "@typescript-eslint/require-await",
        "@typescript-eslint/switch-exhaustiveness-check",
    ]) {
        assert.equal(severity(rules.get(rule)), 2, `${rule} should be on`);
    }

    const { parserOptions } = config.languageOptions;

    assert.equal(parserOptions.projectService, true);
    assert.ok(
        parserOptions.tsconfigRootDir === undefined || path.isAbsolute(parserOptions.tsconfigRootDir),
        `tsconfigRootDir must be absolute, got ${String(parserOptions.tsconfigRootDir)}`,
    );
    assert.ok("process" in config.languageOptions.globals);
    assert.ok(!("describe" in config.languageOptions.globals));
});

test("JS files have type-checking disabled", async () => {
    const { config, rules } = await resolvedConfig("src/valid/script.js");

    assert.ok(!config.languageOptions.parserOptions?.projectService);
    assert.equal(severity(rules.get("@typescript-eslint/no-floating-promises")), 0);

    for (const rule of JS_ONLY_RULES) {
        assert.equal(severity(rules.get(rule)), 2, `${rule} should be on`);
    }
});

test("JS files are parsed by module system", async () => {
    const { config: cjs } = await resolvedConfig("src/valid/script.cjs");
    const { config: mjs } = await resolvedConfig("src/valid/script.js");

    assert.equal(cjs.languageOptions.sourceType, "commonjs");
    assert.equal(mjs.languageOptions.sourceType, "module");
});

test("dist and coverage are ignored at any depth", async () => {
    const paths = ["dist/a.ts", "packages/x/dist/a.ts", "coverage/a.js", "packages/x/coverage/a.js"];
    const ignored = await Promise.all(paths.map((rel) => eslint.isPathIgnored(rel)));

    for (const [index, rel] of paths.entries()) {
        assert.ok(ignored.at(index), `${rel} should be ignored`);
    }

    assert.ok(!(await eslint.isPathIgnored("src/distance.ts")));
});

test("vue files are not linted by the default config", async () => {
    assert.equal(await eslint.calculateConfigForFile("src/App.vue"), undefined);
});

test("vue config lints SFCs without TypeScript false positives", async () => {
    const files = ["src/valid/OverloadedPicker.vue", "src/valid/DeclaredGlobals.vue", "src/valid/OptionsWidget.vue"];
    const results = await Promise.all(files.map((file) => lint(file, vueEslint)));

    for (const [index, result] of results.entries()) {
        assert.deepEqual(result.messages, [], `${files.at(index)}:\n${describeMessages(result.messages)}`);
    }
});

test("vue config runs type-aware rules", async () => {
    const result = await lint("src/invalid/FloatingPromise.vue", vueEslint);
    const ruleIds = result.messages.map((m) => m.ruleId);

    assert.ok(
        ruleIds.includes("@typescript-eslint/no-floating-promises"),
        describeMessages(result.messages),
    );
    assert.ok(result.messages.every((m) => m.fatal !== true), describeMessages(result.messages));

    const { rules } = await resolvedConfig("src/valid/OverloadedPicker.vue", vueEslint);

    assert.deepEqual(rules.get("curly"), [2, "all"]);

    for (const rule of ["no-undef", "no-redeclare", "import-x/no-unresolved", "import-x/no-default-export"]) {
        assert.equal(severity(rules.get(rule)), 0, `${rule} should be off`);
    }
});

test("running the CLI from a subdirectory lints typed files", () => {
    const run = spawnSync(process.execPath, [eslintBin, "index.ts", "component.tsx"], {
        cwd: path.join(fixtureDir, "src/valid"),
        encoding: "utf8",
    });

    assert.equal(run.status, 0, `${run.stdout}${run.stderr}`);
});
