export interface HelperOptions {
    readonly name: string;
}

export async function helper(options: HelperOptions): Promise<string> {
    await Promise.resolve();

    return `Hello, ${options.name}`;
}
