import type { Linter } from "eslint";

declare const config: Linter.Config[];

/** Opt-in config for Vue single-file components with `<script lang="ts">`. */
export declare const vue: Linter.Config[];

export default config;
