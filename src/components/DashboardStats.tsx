import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  ListTodo, 
  TrendingUp, 
  AlertTriangle,
  CalendarDays,
  Sparkles
} from 'lucide-react';
import { Task } from '../types/task';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface DashboardStatsProps {
  tasks: Task[];
  onQuickFilter: (status: string) => void;
  currentFilter: string;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ tasks, onQuickFilter, currentFilter }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in_progress').length;
  const todo = tasks.filter(t => t.status === 'todo').length;
  const urgentCount = tasks.filter(t => t.priority === 'urgent' && t.status !== 'completed').length;

  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Find upcoming due tasks
  const today = new Date().toISOString().split('T')[0];
  const upcomingCount = tasks.filter(t => t.dueDate >= today && t.status !== 'completed').length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-800 p-8 text-white shadow-xl">
        <div className="absolute -right-10 -bottom-10 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute right-20 top-5 h-32 w-32 rounded-full bg-violet-400/20 blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
              <span>Productivity Hub</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Halo, Selamat Datang! 👋
            </h1>
            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              Anda memiliki <span className="font-semibold text-white underline decoration-yellow-400">{inProgress} tugas</span> sedang berjalan dan <span className="font-semibold text-white underline decoration-yellow-400">{upcomingCount} tugas</span> mendekati tenggat waktu. Tetap semangat menggapai target hari ini!
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 min-w-[220px]">
            <div className="flex items-center justify-between w-full mb-2">
              <span className="text-xs font-medium text-indigo-100">Progres Keseluruhan</span>
              <span className="text-lg font-bold text-white">{completionRate}%</span>
            </div>
            <Progress value={completionRate} className="h-2 w-full bg-black/20 [&>div]:bg-gradient-to-r [&>div]:from-emerald-400 [&>div]:to-teal-300" />
            <span className="text-[11px] text-indigo-200 mt-2">
              {completed} dari {total} tugas selesai
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: All Tasks */}
        <div 
          onClick={() => onQuickFilter('all')}
          className={`cursor-pointer transition-all duration-300 rounded-2xl p-5 border ${
            currentFilter === 'all' 
              ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 shadow-md ring-2 ring-indigo-500/20' 
              : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="h-10 w-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <ListTodo className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800 text-[11px]">
              Semua
            </Badge>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{total}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Total Tugas</p>
          </div>
        </div>

        {/* Card 2: In Progress */}
        <div 
          onClick={() => onQuickFilter('in_progress')}
          className={`cursor-pointer transition-all duration-300 rounded-2xl p-5 border ${
            currentFilter === 'in_progress' 
              ? 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-500 shadow-md ring-2 ring-amber-500/20' 
              : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-amber-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-900/60 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Clock className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800 text-[11px]">
              Aktif
            </Badge>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{inProgress}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Sedang Dikerjakan</p>
          </div>
        </div>

        {/* Card 3: Completed */}
        <div 
          onClick={() => onQuickFilter('completed')}
          className={`cursor-pointer transition-all duration-300 rounded-2xl p-5 border ${
            currentFilter === 'completed' 
              ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 shadow-md ring-2 ring-emerald-500/20' 
              : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-emerald-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 text-[11px]">
              Selesai
            </Badge>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{completed}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Tugas Selesai</p>
          </div>
        </div>

        {/* Card 4: Urgent Attention */}
        <div 
          onClick={() => onQuickFilter('urgent')}
          className={`cursor-pointer transition-all duration-300 rounded-2xl p-5 border ${
            currentFilter === 'urgent' 
              ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-500 shadow-md ring-2 ring-rose-500/20' 
              : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-rose-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="h-10 w-10 rounded-xl bg-rose-100 dark:bg-rose-900/60 flex items-center justify-center text-rose-600 dark:text-rose-400">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <Badge variant="outline" className="bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800 text-[11px]">
              Prioritas
            </Badge>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{urgentCount}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Tugas Mendesak</p>
          </div>
        </div>
      </div>
    </div>
  );
};
