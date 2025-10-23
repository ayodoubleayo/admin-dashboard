'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
function groupByDay(txs:any[]){
  const map:any = {};
  txs.forEach((t:any)=>{
    const d = new Date(t.date);
    const key = d.toISOString().slice(0,10);
    map[key] = map[key] || { date:key, volume:0, count:0 };
    map[key].volume += t.amount;
    map[key].count += 1;
  });
  const arr = Object.values(map).sort((a:any,b:any)=> new Date(a.date).getTime() - new Date(b.date).getTime());
  return arr;
}
export default function TransactionsCharts({txs, loading}:{txs:any[], loading:boolean}){
  const daily = groupByDay(txs);
  const methodMap:any = {};
  txs.forEach(t=> { methodMap[t.method] = (methodMap[t.method]||0) + 1; });
  const pieData = Object.keys(methodMap).map(k=> ({ name:k, value: methodMap[k] }));
  const COLORS = ['#0067B8','#00B74A','#FFB800','#FF6B6B'];
  return (
    <div className='space-y-6'>
      <div className='bg-white dark:bg-gray-800 shadow-md rounded p-4'>
        <h3 className='font-semibold mb-3 text-gray-800 dark:text-white'>Daily Volume</h3>
        <div style={{ width:'100%', height:250 }}>
          <ResponsiveContainer>
            <LineChart data={daily}>
              <XAxis dataKey='date' />
              <YAxis />
              <Tooltip />
              <Line type='monotone' dataKey='volume' stroke='#0067B8' strokeWidth={2}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className='bg-white dark:bg-gray-800 shadow-md rounded p-4'>
        <h3 className='font-semibold mb-3 text-gray-800 dark:text-white'>Transactions by Method</h3>
        <div style={{ width:'100%', height:250 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={pieData} dataKey='value' nameKey='name' cx='50%' cy='50%' outerRadius={80} label>
                {pieData.map((entry:any, index:number)=> (
<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
