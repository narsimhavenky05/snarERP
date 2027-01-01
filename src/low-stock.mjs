/**
 * Report whether on-hand stock has reached its reorder threshold.
 *
 * The threshold is inclusive: `isLowStock(5, 5)` is true, `isLowStock(6, 5)` is false.
 * Both values must be non-negative safe integers; anything else throws a TypeError.
 * This only answers a question. It never creates purchases.
 *
 * isLowStock(0, 3)  // true
 * isLowStock(3, 3)  // true
 * isLowStock(4, 3)  // false
 */
export function isLowStock(onHand, threshold) {
  for (const value of [onHand, threshold]) {
    if (!Number.isSafeInteger(value) || value < 0) throw new TypeError('onHand and threshold must be non-negative safe integers');
  }
  return onHand <= threshold;
}
