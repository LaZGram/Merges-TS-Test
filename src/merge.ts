import { reverseDescendingToAscending } from './utils/reverseDescendingToAscending';
import { mergeAscending } from './utils/mergeAscending';

export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[],
): number[] {
  const reversedCollection2 = reverseDescendingToAscending(collection2);

  const mergedFirstTwo = mergeAscending(collection1, reversedCollection2);
  return mergeAscending(mergedFirstTwo, collection3);
}
