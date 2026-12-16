export function persianNumber(value: number | string): string {
    const number: number = Number(value);
    if (!Number.isFinite(number)) return String(number);

    return new Intl.NumberFormat("fa-IR").format(number);
}

export function persianDate(value: string): string {
    if (!value) return "بدون تاریخ";
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat("fa-IR", {
        day: "numeric",
        month: "short",
    }).format(date);
}