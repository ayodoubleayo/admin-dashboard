'use client';

import { useState } from 'react';

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <button
        className="md:hidden p-2 m-2 bg-blue-600 text-white rounded"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <aside
        className={`fixed md:relative z-20 h-screen bg-white dark:bg-gray-800 shadow-md flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } w-64`}
      >
        <div className="p-6 font-bold text-xl border-b dark:border-gray-700">
          FinTech Dashboard
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="/transactions" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            Transactions
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            Analytics
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            Users
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            Settings
          </a>
        </nav>
      </aside>
    </>
  );
}
