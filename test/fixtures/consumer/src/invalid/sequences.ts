export function total(count: number, price: number): number {
    let next = count;
    const result = (next++, next * price);

    return result;
}
