'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';
import { fetchTransactions } from '@/lib/api';
export default function StatusBarChart() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    async function loadData() {
      const tx = await fetchTransactions();
      const grouped: Record<string, number> = { success: 0, pending: 0, failed: 0 };
      tx.forEach((t: any) => grouped[t.status]++);
      setData(Object.entries(grouped).map(([status, count]) => ({ status, count })));
    }
    loadData();
  }, []);
  return (
    <div className='p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md'>
      <h3 className='text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200'>Transaction Status Overview</h3>
      <ResponsiveContainer width='100%' height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey='status' />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey='count' fill='#3b82f6' barSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
