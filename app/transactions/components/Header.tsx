'use client';
import { useEffect, useState } from 'react';
export default function Header(){
  const [dark, setDark] = useState(false);
  useEffect(()=>{ document.documentElement.classList.toggle('dark', dark); }, [dark]);
  return (
    <header className='flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow'>
      <div className='flex items-center space-x-3'>
        <h1 className='text-xl font-semibold dark:text-white'>Transactions</h1>
        <span className='text-sm text-gray-500 dark:text-gray-300'>FinTech demo</span>
      </div>
      <div className='flex items-center space-x-3'>
        <button className='px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded' onClick={()=>setDark(!dark)}>
          {dark? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  );
}
