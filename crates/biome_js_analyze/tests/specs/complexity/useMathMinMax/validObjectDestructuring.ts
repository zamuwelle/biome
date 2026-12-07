/* should not generate diagnostics */
export function localPattern(props: { a: Date; b: Date }): Date {
    const { a, b } = props;
    return a > b ? a : b;
}

export function memberAccess(props: { a: Date; b: Date }): Date {
    return props.a > props.b ? props.a : props.b;
}

export function paramPattern({ a, b }: { a: Date; b: Date }): Date {
    return a > b ? a : b;
}
