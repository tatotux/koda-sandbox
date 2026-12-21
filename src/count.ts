export function count(items: string[]): number {
  return new Set(items).size
}

export function countCaseInsensitive(items: string[]): number {
  return new Set(items.map((item) => item.toLowerCase())).size
}
