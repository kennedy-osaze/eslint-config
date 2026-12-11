export function parse(input: string): unknown {
    try {
        return JSON.parse(input);
    } catch (error) {
        throw new Error("Failed to parse input");
    }
}
