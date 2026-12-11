export function build(): (() => number)[] {
    const fns: (() => number)[] = [];

    for (var i = 0; i < 3; i++) {
        fns.push(() => i);
    }

    return fns;
}
