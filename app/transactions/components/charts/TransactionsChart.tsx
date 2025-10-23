'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { useEffect, useState } from 'react';
import { fetchTransactions } from '@/lib/api';
interface ChartData {
  date: string;
  total: number;
}
export default function TransactionsChart() {
  const [data, setData] = useState<ChartData[]>([]);
  useEffect(() => {
    async function loadData() {
      const transactions = await fetchTransactions();
      const grouped: Record<string, number> = {};
      transactions.forEach((t: any) => {
        const date = t.date.split('T')[0];
        grouped[date] = (grouped[date] || 0) + t.amount;
      });
      const formatted = Object.entries(grouped)
        .map(([date, total]) => ({ date, total }))
        .sort((a, b) => a.date.localeCompare(b.date));
      setData(formatted);
    }
    loadData();
  }, []);
  return (
    <div className='p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md'>
      <h3 className='text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200'>
        Transactions Over Time
      </h3>
      <ResponsiveContainer width='100%' height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray='3 3' stroke='#ccc' />
          <XAxis dataKey='date' tick={{ fill: '#888' }} />
          <YAxis tick={{ fill: '#888' }} />
          <Tooltip />
          <Legend />
          <Line type='monotone' dataKey='total' stroke='#3b82f6' strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
