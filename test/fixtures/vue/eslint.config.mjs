import { defineConfig } from "eslint/config";
import pluginVue from "eslint-plugin-vue";

import config, { vue } from "../../../index.mjs";

export default defineConfig(config, vue, pluginVue.configs["flat/recommended"], {
    languageOptions: {
        parserOptions: {
            tsconfigRootDir: import.meta.dirname,
        },
    },
});
