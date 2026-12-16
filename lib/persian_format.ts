export function persianNumber(value: number | string): string {
    const number: number = Number(value);
    if (!Number.isFinite(number)) return String(number);

    return new Intl.NumberFormat("fa-IR").format(number);
}