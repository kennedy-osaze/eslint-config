import { helper, type HelperOptions } from "./helper.js";

const DEFAULT_OPTIONS: HelperOptions = { name: "world" };

export async function main(): Promise<string> {
    const greeting = await helper(DEFAULT_OPTIONS);

    return greeting.toUpperCase();
}
