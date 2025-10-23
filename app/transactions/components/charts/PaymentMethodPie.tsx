'use client';
import { PieChart, Pie, Tooltip, Cell, Legend, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';
import { fetchTransactions } from '@/lib/api';
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
export default function PaymentMethodPie() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    async function loadData() {
      const tx = await fetchTransactions();
      const grouped: Record<string, number> = {};
      tx.forEach((t: any) => {
        grouped[t.method] = (grouped[t.method] || 0) + 1;
      });
      setData(Object.entries(grouped).map(([name, value]) => ({ name, value })));
    }
    loadData();
  }, []);
  return (
    <div className='p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md'>
      <h3 className='text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200'>Payment Method Distribution</h3>
      <ResponsiveContainer width='100%' height={300}>
        <PieChart>
          <Pie data={data} dataKey='value' nameKey='name' cx='50%' cy='50%' outerRadius={100}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
