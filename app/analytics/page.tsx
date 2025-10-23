'use client';

import Sidebar from '../transactions/components/Sidebar';
import Header from '../transactions/components/Header';
import TransactionsChart from '../transactions/components/charts/TransactionsChart';
import PaymentMethodPie from '../transactions/components/charts/PaymentMethodPie';
import StatusBarChart from '../transactions/components/charts/StatusBarChart';
import { FilterProvider, useFilters } from '../transactions/components/FilterContext';

function FilterControls() {
  const { filters, setFilters } = useFilters();

  return (
    <div className="flex flex-wrap items-center gap-4">
      <label className="text-gray-700 dark:text-gray-300">
        Date Range:
        <select
          value={filters.range}
          onChange={(e) => setFilters({ ...filters, range: Number(e.target.value) })}
          className="ml-2 border rounded p-1"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="60">Last 60 days</option>
        </select>
      </label>

      <label className="text-gray-700 dark:text-gray-300">
        Method:
        <select
          value={filters.method}
          onChange={(e) => setFilters({ ...filters, method: e.target.value })}
          className="ml-2 border rounded p-1"
        >
          <option value="all">All</option>
          <option value="card">Card</option>
          <option value="bank">Bank</option>
          <option value="usdt">USDT</option>
          <option value="paypal">PayPal</option>
        </select>
      </label>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <FilterProvider>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="p-6 space-y-6 overflow-y-auto">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
              Analytics Dashboard
            </h2>
            <FilterControls />
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TransactionsChart />
              <PaymentMethodPie />
              <StatusBarChart />
            </section>
          </main>
        </div>
      </div>
    </FilterProvider>
  );
}
