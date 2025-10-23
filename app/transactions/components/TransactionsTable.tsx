'use client';

import { useMemo, useState } from 'react';

type Transaction = {
  id: string;
  user?: { name?: string };
  date: string;
  amount: number;
  method: string;
  status: string;
};

export default function TransactionsTable({
  txs,
  loading,
}: {
  txs: Transaction[];
  loading: boolean;
}) {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = useMemo(() => {
    let arr = txs.slice();

    if (search) {
      const s = search.toLowerCase();
      arr = arr.filter(
        (t) =>
          (t.user?.name || '').toLowerCase().includes(s) ||
          (t.id || '').toLowerCase().includes(s)
      );
    }

    arr.sort((a, b) => {
      if (sortField === 'date') {
        const da = new Date(a.date).getTime();
        const db = new Date(b.date).getTime();
        return sortDir === 'asc' ? da - db : db - da;
      } else {
        return sortDir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
    });

    return arr;
  }, [txs, search, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  const formatCurrency = (n: number) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded p-4 overflow-x-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by user or tx id"
          className="p-2 border rounded w-full md:w-1/3"
        />
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-600 dark:text-gray-300">Sort:</label>
          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value as 'date' | 'amount')}
            className="p-2 border rounded"
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
          </select>
          <button
            onClick={() => setSortDir((s) => (s === 'asc' ? 'desc' : 'asc'))}
            className="px-3 py-1 border rounded"
          >
            {sortDir === 'asc' ? 'Asc' : 'Desc'}
          </button>
        </div>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="py-2 px-3">Tx ID</th>
            <th className="py-2 px-3">User</th>
            <th className="py-2 px-3">Date</th>
            <th className="py-2 px-3">Amount</th>
            <th className="py-2 px-3">Method</th>
            <th className="py-2 px-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={6} className="py-6 text-center">
                Loading...
              </td>
            </tr>
          ) : pageData.length ? (
            pageData.map((t) => (
              <tr key={t.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="py-2 px-3 font-mono text-sm">{t.id}</td>
                <td className="py-2 px-3">{t.user?.name}</td>
                <td className="py-2 px-3">{new Date(t.date).toLocaleString()}</td>
                <td className="py-2 px-3">{formatCurrency(t.amount)}</td>
                <td className="py-2 px-3 capitalize">{t.method}</td>
                <td className="py-2 px-3 capitalize">{t.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="py-6 text-center">
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="flex items-center justify-between mt-3">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          Page {page} of {totalPages}
        </div>
        <div className="space-x-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 border rounded"
          >
            Prev
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1 border rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
