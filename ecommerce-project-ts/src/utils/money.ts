export function formatMoney(amountCents: number) {
    const sign = amountCents < 0 ? '-' : '';
    const absoluteAmount = Math.abs(amountCents);
    return `${sign}$${(absoluteAmount / 100).toFixed(2)}`;
}

