export async function load(): Promise<number> {
    return Promise.resolve(1).then((value) => value + 1);
}
