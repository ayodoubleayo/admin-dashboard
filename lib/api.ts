export async function fetchTransactions({ range = 30, method = 'all' } = {}) {
  const now = new Date();
  const transactions = Array.from({ length: 80 }).map((_, i) => {
    const daysAgo = Math.floor(Math.random() * 60);
    const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    const methods = ['card', 'bank', 'usdt', 'paypal'];
    const statuses = ['success', 'pending', 'failed'];
    return {
      id: i + 1,
      amount: Math.floor(Math.random() * 500) + 20,
      method: methods[Math.floor(Math.random() * methods.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      date: date.toISOString(),
    };
  });
  let filtered = transactions;
  if (method !== 'all') {
    filtered = filtered.filter(t => t.method === method);
  }
  const cutoff = new Date(now.getTime() - range * 24 * 60 * 60 * 1000);
  filtered = filtered.filter(t => new Date(t.date) >= cutoff);
  return filtered.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
}
