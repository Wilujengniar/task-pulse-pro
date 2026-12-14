import React from 'react';
import { 
  CheckSquare, 
  Plus, 
  Search, 
  Moon, 
  Sun, 
  RotateCcw, 
  LayoutGrid, 
  List, 
  BarChart3,
  Sparkles
} from 'lucide-react';
import { Button } from './ui/button';

interface NavbarProps {
  onOpenNewTask: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  viewMode: 'list' | 'kanban' | 'analytics';
  onViewModeChange: (mode: 'list' | 'kanban' | 'analytics') => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenNewTask,
  searchTerm,
  onSearchChange,
  viewMode,
  onViewModeChange,
  darkMode,
  onToggleDarkMode,
  onResetData,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 ring-2 ring-indigo-500/20">
            <CheckSquare className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                Task<span className="text-indigo-600 dark:text-indigo-400">Pulse</span>
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                PRO
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
              Manajemen Tugas Modern & Responsif
            </p>
          </div>
        </div>

        {/* View Switcher Tabs (Desktop) */}
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700/60">
          <button
            onClick={() => onViewModeChange('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'list'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <List className="h-4 w-4" />
            <span>Daftar Tugas</span>
          </button>
          <button
            onClick={() => onViewModeChange('kanban')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'kanban'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Papan Kanban</span>
          </button>
          <button
            onClick={() => onViewModeChange('analytics')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'analytics'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            <span>Statistik</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark Mode Toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={onToggleDarkMode}
            className="h-10 w-10 rounded-xl border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            title="Ganti Tema"
          >
            {darkMode ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
          </Button>

          {/* Reset Data Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={onResetData}
            className="h-10 w-10 rounded-xl border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hidden sm:flex"
            title="Reset Data Contoh"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>

          {/* Add Task Primary Button */}
          <Button
            onClick={onOpenNewTask}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg shadow-indigo-600/25 rounded-xl h-10 px-4 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="h-5 w-5" />
            <span className="hidden sm:inline">Tugas Baru</span>
          </Button>
        </div>
      </div>

      {/* Mobile View Switcher Bar */}
      <div className="flex md:hidden items-center justify-around bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-2 py-2">
        <button
          onClick={() => onViewModeChange('list')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
            viewMode === 'list'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <List className="h-3.5 w-3.5" />
          <span>Daftar</span>
        </button>
        <button
          onClick={() => onViewModeChange('kanban')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
            viewMode === 'kanban'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Kanban</span>
        </button>
        <button
          onClick={() => onViewModeChange('analytics')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
            viewMode === 'analytics'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <BarChart3 className="h-3.5 w-3.5" />
          <span>Statistik</span>
        </button>
      </div>
    </header>
  );
};
