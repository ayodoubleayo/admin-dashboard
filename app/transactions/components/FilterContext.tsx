'use client';
import { createContext, useContext, useState } from 'react';
const FilterContext = createContext<any>(null);
export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState({ range: 30, method: 'all' });
  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      {children}
    </FilterContext.Provider>
  );
}
export function useFilters() {
  return useContext(FilterContext);
}
