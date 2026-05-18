import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface StudentSearchProps {
  onSearch: (query: string) => void;
}

export function StudentSearch({ onSearch }: StudentSearchProps) {
  const [query, setQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  };

  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search className="h-4 w-4 text-slate-400" />
      </div>
      <input
        type="text"
        className="block w-full pl-11 pr-4 py-2.5 bg-slate-100 border-none rounded-full text-sm placeholder-slate-400 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
        placeholder="Search by Name or Student ID..."
        value={query}
        onChange={handleChange}
      />
    </div>
  );
}
