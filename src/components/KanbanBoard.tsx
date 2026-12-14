import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  ListTodo, 
  Calendar, 
  MoreHorizontal, 
  Trash2, 
  Edit3, 
  ArrowRight, 
  ArrowLeft
} from 'lucide-react';
import { Task, Status, Priority } from '../types/task';
import { Button } from './ui/button';

interface KanbanBoardProps {
  tasks: Task[];
  onToggleStatus: (id: string) => void;
  onUpdateStatus: (id: string, newStatus: Status) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const COLUMNS: { id: Status; title: string; colorClass: string; headerBg: string; icon: React.ReactNode }[] = [
  { 
    id: 'todo', 
    title: 'Belum Dimulai', 
    colorClass: 'border-slate-200 dark:border-slate-800', 
    headerBg: 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300',
    icon: <ListTodo className="h-4 w-4 text-slate-500" />
  },
  { 
    id: 'in_progress', 
    title: 'Sedang Berjalan', 
    colorClass: 'border-amber-200/80 dark:border-amber-900/40', 
    headerBg: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400',
    icon: <Clock className="h-4 w-4 text-amber-500" />
  },
  { 
    id: 'completed', 
    title: 'Selesai', 
    colorClass: 'border-emerald-200/80 dark:border-emerald-900/40', 
    headerBg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400',
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />
  },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onToggleStatus,
  onUpdateStatus,
  onEditTask,
  onDeleteTask,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {COLUMNS.map(col => {
        const columnTasks = tasks.filter(t => t.status === col.id);

        return (
          <div 
            key={col.id}
            className="bg-slate-50/70 dark:bg-slate-900/50 rounded-3xl p-4 border border-slate-200/80 dark:border-slate-800 flex flex-col min-h-[550px]"
          >
            {/* Column Header */}
            <div className={`flex items-center justify-between px-4 py-3 rounded-2xl mb-4 font-semibold text-xs ${col.headerBg}`}>
              <div className="flex items-center gap-2">
                {col.icon}
                <span className="font-bold">{col.title}</span>
              </div>
              <span className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-lg text-xs shadow-sm font-extrabold">
                {columnTasks.length}
              </span>
            </div>

            {/* Task Cards Container */}
            <div className="space-y-3 flex-1">
              {columnTasks.length === 0 ? (
                <div className="h-32 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 text-xs font-medium">
                  Belum ada tugas
                </div>
              ) : (
                columnTasks.map(task => {
                  const priorityColor = 
                    task.priority === 'urgent' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                    task.priority === 'high' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                    task.priority === 'medium' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' :
                    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

                  return (
                    <div 
                      key={task.id}
                      className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-3 group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${priorityColor}`}>
                          {task.priority}
                        </span>
                        <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded-md">
                          {task.category}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                          {task.title}
                        </h4>
                        {task.description && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          <span>{task.dueDate}</span>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1">
                          {col.id !== 'todo' && (
                            <button
                              onClick={() => {
                                const prevStatus: Status = col.id === 'completed' ? 'in_progress' : 'todo';
                                onUpdateStatus(task.id, prevStatus);
                              }}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 transition-colors"
                              title="Geser ke Kiri"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {col.id !== 'completed' && (
                            <button
                              onClick={() => {
                                const nextStatus: Status = col.id === 'todo' ? 'in_progress' : 'completed';
                                onUpdateStatus(task.id, nextStatus);
                              }}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 transition-colors"
                              title="Geser ke Kanan"
                            >
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            onClick={() => onEditTask(task)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteTask(task.id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50 text-slate-400 hover:text-rose-600 transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
