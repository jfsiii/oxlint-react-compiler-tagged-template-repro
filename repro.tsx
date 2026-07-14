function useTemplate(_s: TemplateStringsArray, ..._v: unknown[]): string {
    return '';
}

function Bar({ pct }: { pct: number }) {
    const style = useTemplate`${pct}%`;
    return <div>{style}</div>;
}

export default Bar;
