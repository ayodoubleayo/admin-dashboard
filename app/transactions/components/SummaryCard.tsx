'use client';
interface Props { title:string; value:string; loading?:boolean; }
export default function SummaryCard({title,value,loading=false}:Props){
  return (
    <div className='bg-white dark:bg-gray-800 shadow-md rounded p-4 flex flex-col justify-between'>
      <div className='text-sm text-gray-500 dark:text-gray-300'>{title}</div>
      <div className='text-2xl font-bold text-gray-900 dark:text-white mt-2'>
        {loading ? 'Loading...' : value}
      </div>
    </div>
  );
}
