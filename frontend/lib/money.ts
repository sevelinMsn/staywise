export function formatRwf(amount: number) {
  return `RWF ${Math.round(Number(amount)).toLocaleString("en-US")}`;
}
