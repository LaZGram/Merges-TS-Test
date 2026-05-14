export function reverseDescendingToAscending(collection: number[]): number[] {
  const result: number[] = [];

  for (let i = collection.length - 1; i >= 0; i--) {
    result.push(collection[i]);
  }

  return result;
}
