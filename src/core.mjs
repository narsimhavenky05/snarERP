export function stockBalance(movements) {
  if (!Array.isArray(movements)) throw new TypeError('movements must be an array');
  let balance=0;
  for (const m of movements) {
    if (!m || !Number.isSafeInteger(m.quantity) || m.quantity <= 0 || !['in','out'].includes(m.type)) throw new TypeError('invalid movement');
    balance += m.type === 'in' ? m.quantity : -m.quantity;
    if (!Number.isSafeInteger(balance) || balance < 0) throw new RangeError('invalid stock balance');
  }
  return balance;
}
