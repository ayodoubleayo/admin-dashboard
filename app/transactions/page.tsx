'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import TransactionsTable from './components/TransactionsTable';
import TransactionsCharts from './components/TransactionsCharts';

export default function TransactionsPage() {
  const [txs, setTxs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchTx() {
      setLoading(true);
      try {
        const res = await axios.get('/api/transactions');
        if (mounted) setTxs(res.data.data || []);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchTx();
    return () => {
      mounted = false;
    };
  }, []);

  const totalVolume = txs.reduce((sum, t) => sum + (t.amount || 0), 0);
  const txCount = txs.length;
  const avg = txCount ? totalVolume / txCount : 0;

  const formatCurrency = (n: number) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-auto">
        <Header />
        <main className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SummaryCard
              title="Total Volume"
              value={formatCurrency(totalVolume)}
              loading={loading}
            />
            <SummaryCard
              title="Transaction Count"
              value={txCount.toLocaleString()}
              loading={loading}
            />
            <SummaryCard
              title="Average Value"
              value={formatCurrency(avg)}
              loading={loading}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TransactionsCharts txs={txs} loading={loading} />
            <TransactionsTable txs={txs} loading={loading} />
          </div>
        </main>
      </div>
    </div>
  );
}
