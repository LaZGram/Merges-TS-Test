import { merge } from './merge';

const collection1 = [1, 3, 5, 7];
const collection2 = [10, 8, 6, 4, 2];
const collection3 = [0, 9, 11, 12];

const result = merge(collection1, collection2, collection3);

console.log(result);
