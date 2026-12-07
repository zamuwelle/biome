/* should generate diagnostics */
export function paramPattern({ a, b }: { a: number; b: number }): number {
    return a > b ? a : b;
}
