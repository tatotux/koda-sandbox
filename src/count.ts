export function count(items: string[]): number {
  return new Set(items).size
}
