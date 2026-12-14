import React from 'react';
import { Search, Filter, Calendar, Tag, ArrowUpDown, X } from 'lucide-react';
import { Category, Priority, Status } from '../types/task';
import { Button } from './ui/button';

interface TaskFilterProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  selectedCategory: Category | 'All';
  onCategoryChange: (cat: Category | 'All') => void;
  selectedPriority: Priority | 'All';
  onPriorityChange: (pri: Priority | 'All') => void;
  selectedStatus: Status | 'All';
  onStatusChange: (status: Status | 'All') => void;
  sortBy: 'dueDate' | 'priority' | 'title' | 'createdAt';
  onSortChange: (sort: 'dueDate' | 'priority' | 'title' | 'createdAt') => void;
  onResetFilters: () => void;
  totalFiltered: number;
}

const CATEGORIES: (Category | 'All')[] = ['All', 'Work', 'Personal', 'Study', 'Health', 'Finance'];
const PRIORITIES: (Priority | 'All')[] = ['All', 'urgent', 'high', 'medium', 'low'];
const STATUSES: (Status | 'All')[] = ['All', 'todo', 'in_progress', 'completed'];

export const TaskFilterBar: React.FC<TaskFilterProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedPriority,
  onPriorityChange,
  selectedStatus,
  onStatusChange,
  sortBy,
  onSortChange,
  onResetFilters,
  totalFiltered,
}) => {
  const hasActiveFilters = 
    searchTerm !== '' || 
    selectedCategory !== 'All' || 
    selectedPriority !== 'All' || 
    selectedStatus !== 'All';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
      {/* Top Bar: Search and Sort */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        {/* Search input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari tugas berdasarkan judul atau tag..."
            value={searchTerm}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
          {searchTerm && (
            <button 
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Sort & Count */}
        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
            Menampilkan <strong className="text-slate-900 dark:text-white">{totalFiltered}</strong> tugas
          </span>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <ArrowUpDown className="h-3.5 w-3.5" /> Urutkan:
            </span>
            <select
              value={sortBy}
              onChange={e => onSortChange(e.target.value as any)}
              className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="dueDate">Tenggat Waktu</option>
              <option value="priority">Prioritas</option>
              <option value="createdAt">Terbaru Dibuat</option>
              <option value="title">Judul (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 mr-2">
          <Filter className="h-3.5 w-3.5 text-indigo-500" /> Kategori:
        </div>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat === 'All' ? 'Semua Kategori' : cat}
          </button>
        ))}

        <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block" />

        <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 mr-2">
          Prioritas:
        </div>
        {PRIORITIES.map(pri => (
          <button
            key={pri}
            onClick={() => onPriorityChange(pri)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all uppercase tracking-wider ${
              selectedPriority === pri
                ? 'bg-violet-600 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {pri === 'All' ? 'Semua' : pri}
          </button>
        ))}

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetFilters}
            className="ml-auto text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 h-8 px-2.5 rounded-xl"
          >
            Reset Filter
          </Button>
        )}
      </div>
    </div>
  );
};
