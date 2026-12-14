import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Tag, 
  MoreVertical, 
  Trash2, 
  Edit3, 
  AlertCircle,
  FolderKanban,
  CheckSquare
} from 'lucide-react';
import { Task, Priority, Status } from '../types/task';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface TaskListProps {
  tasks: Task[];
  onToggleStatus: (id: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onOpenNewTask: () => void;
}

const PRIORITY_STYLES: Record<Priority, { label: string; badgeClass: string; borderClass: string }> = {
  urgent: { label: 'Mendesak', badgeClass: 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800', borderClass: 'border-l-rose-500' },
  high: { label: 'Tinggi', badgeClass: 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800', borderClass: 'border-l-amber-500' },
  medium: { label: 'Sedang', badgeClass: 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800', borderClass: 'border-l-indigo-500' },
  low: { label: 'Rendah', badgeClass: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700', borderClass: 'border-l-slate-400' },
};

const CATEGORY_COLORS: Record<string, string> = {
  Work: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  Personal: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  Study: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  Health: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
  Finance: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
};

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggleStatus,
  onEditTask,
  onDeleteTask,
  onOpenNewTask,
}) => {
  if (tasks.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="h-16 w-16 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-2xl mx-auto flex items-center justify-center mb-4">
          <FolderKanban className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Tidak ada tugas ditemukan</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
          Belum ada tugas yang sesuai dengan filter atau pencarian Anda. Coba ubah kata kunci atau buat tugas baru.
        </p>
        <Button
          onClick={onOpenNewTask}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl h-10 px-5 shadow-lg shadow-indigo-600/20"
        >
          Buat Tugas Pertama
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map(task => {
        const isCompleted = task.status === 'completed';
        const priorityConfig = PRIORITY_STYLES[task.priority];
        const categoryColor = CATEGORY_COLORS[task.category] || 'bg-slate-100 text-slate-700';

        // Check if overdue
        const today = new Date().toISOString().split('T')[0];
        const isOverdue = task.dueDate < today && !isCompleted;

        return (
          <div
            key={task.id}
            className={`group bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all duration-200 border-l-4 ${priorityConfig.borderClass} ${
              isCompleted ? 'opacity-75 bg-slate-50/50 dark:bg-slate-900/40' : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Left: Checkbox & Info */}
              <div className="flex items-start gap-3.5 flex-1 min-w-0">
                <button
                  onClick={() => onToggleStatus(task.id)}
                  className={`mt-1 h-6 w-6 rounded-lg border flex items-center justify-center transition-all flex-shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                      : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500 bg-white dark:bg-slate-800'
                  }`}
                  title={isCompleted ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
                >
                  {isCompleted && <CheckCircle2 className="h-4 w-4" />}
                </button>

                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className={`text-base font-semibold tracking-tight text-slate-900 dark:text-white truncate ${isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                      {task.title}
                    </h4>

                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold border ${categoryColor}`}>
                      {task.category}
                    </span>

                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold border uppercase tracking-wider ${priorityConfig.badgeClass}`}>
                      {priorityConfig.label}
                    </span>
                  </div>

                  {task.description && (
                    <p className={`text-xs text-slate-600 dark:text-slate-400 line-clamp-2 ${isCompleted ? 'text-slate-400 dark:text-slate-600' : ''}`}>
                      {task.description}
                    </p>
                  )}

                  {/* Footer tags & due date */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className={`flex items-center gap-1.5 font-medium ${isOverdue ? 'text-rose-600 dark:text-rose-400 font-bold' : ''}`}>
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{task.dueDate}</span>
                      {isOverdue && <span className="text-[10px] bg-rose-100 dark:bg-rose-950 text-rose-600 px-1.5 py-0.2 rounded">Terlambat</span>}
                    </div>

                    {task.estimatedHours && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>Est: {task.estimatedHours} jam</span>
                      </div>
                    )}

                    {task.tags && task.tags.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {task.tags.map(tag => (
                          <span key={tag} className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                            <Tag className="h-3 w-3 text-indigo-400" /> {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEditTask(task)}
                  className="h-9 w-9 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
                  title="Edit Tugas"
                >
                  <Edit3 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDeleteTask(task.id)}
                  className="h-9 w-9 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                  title="Hapus Tugas"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
