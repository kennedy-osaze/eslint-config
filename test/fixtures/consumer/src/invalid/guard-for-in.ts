export function sum(values: Record<string, number>): number {
    let result = 0;

    for (const key in values) {
        result += values[key] ?? 0;
    }

    return result;
}
