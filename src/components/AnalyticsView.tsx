import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Award, 
  Sparkles,
  PieChart as PieIcon
} from 'lucide-react';
import { Task, Category } from '../types/task';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';

interface AnalyticsViewProps {
  tasks: Task[];
}

const CATEGORIES: Category[] = ['Work', 'Personal', 'Study', 'Health', 'Finance'];

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in_progress').length;
  const todo = tasks.filter(t => t.status === 'todo').length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Category breakdown
  const categoryStats = CATEGORIES.map(cat => {
    const catTasks = tasks.filter(t => t.category === cat);
    const catCompleted = catTasks.filter(t => t.status === 'completed').length;
    return {
      category: cat,
      total: catTasks.length,
      completed: catCompleted,
      percentage: catTasks.length > 0 ? Math.round((catCompleted / catTasks.length) * 100) : 0,
    };
  });

  // Priority breakdown
  const urgentCount = tasks.filter(t => t.priority === 'urgent').length;
  const highCount = tasks.filter(t => t.priority === 'high').length;
  const mediumCount = tasks.filter(t => t.priority === 'medium').length;
  const lowCount = tasks.filter(t => t.priority === 'low').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 h-64 w-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
              <span>Analisis & Statistik Produktivitas</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Laporan Kinerja Anda 📊
            </h2>
            <p className="text-indigo-100 text-sm max-w-xl">
              Evaluasi kebiasaan kerja Anda, lacak penyelesaian tugas berdasarkan kategori, dan tingkatkan efisiensi setiap minggunya.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-center min-w-[180px]">
            <p className="text-xs text-indigo-200 font-medium">Tingkat Penyelesaian</p>
            <p className="text-3xl font-extrabold text-white mt-1">{rate}%</p>
            <p className="text-[11px] text-indigo-200 mt-1">Luar Biasa Produktif!</p>
          </div>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <PieIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Progres per Kategori</h3>
                <p className="text-xs text-slate-500">Tingkat penyelesaian tugas tiap topik</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {categoryStats.map(stat => (
              <div key={stat.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{stat.category}</span>
                  <span className="text-slate-500 font-medium">
                    {stat.completed}/{stat.total} selesai ({stat.percentage}%)
                  </span>
                </div>
                <Progress value={stat.percentage} className="h-2 bg-slate-100 dark:bg-slate-800 [&>div]:bg-gradient-to-r [&>div]:from-indigo-500 [&>div]:to-violet-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Priority & Status Summary */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-violet-50 dark:bg-violet-950 flex items-center justify-center text-violet-600 dark:text-violet-400">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Distribusi Prioritas</h3>
              <p className="text-xs text-slate-500">Jumlah tugas berdasarkan tingkat urgensi</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-4">
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">Mendesak</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">{urgentCount}</p>
              <p className="text-[11px] text-slate-500 mt-1">Perlu tindakan segera</p>
            </div>

            <div className="bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 rounded-2xl p-4">
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Prioritas Tinggi</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">{highCount}</p>
              <p className="text-[11px] text-slate-500 mt-1">Target utama minggu ini</p>
            </div>

            <div className="bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/60 rounded-2xl p-4">
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Prioritas Sedang</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">{mediumCount}</p>
              <p className="text-[11px] text-slate-500 mt-1">Tugas regular</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Prioritas Rendah</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">{lowCount}</p>
              <p className="text-[11px] text-slate-500 mt-1">Dapat dikerjakan nanti</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
