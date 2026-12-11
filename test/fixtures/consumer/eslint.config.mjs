import { defineConfig } from "eslint/config";

import config from "../../../index.mjs";

export default defineConfig(config, {
    languageOptions: {
        parserOptions: {
            tsconfigRootDir: import.meta.dirname,
        },
    },
});
