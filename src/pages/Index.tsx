import React, { useState, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { Navbar } from '../components/Navbar';
import { DashboardStats } from '../components/DashboardStats';
import { TaskFilterBar } from '../components/TaskFilterBar';
import { TaskList } from '../components/TaskList';
import { KanbanBoard } from '../components/KanbanBoard';
import { AnalyticsView } from '../components/AnalyticsView';
import { TaskModal } from '../components/TaskModal';
import { Task, Category, Priority, Status } from '../types/task';
import { CheckSquare, Sparkles, Heart } from 'lucide-react';

export default function Index() {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskStatus, resetToDefault } = useTasks();

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('taskpulse_dark_mode') === 'true';
  });

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('taskpulse_dark_mode', String(next));
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Sync initial dark mode class
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // View mode
  const [viewMode, setViewMode] = useState<'list' | 'kanban' | 'analytics'>('list');

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedPriority, setSelectedPriority] = useState<Priority | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<Status | 'All' | 'urgent'>('All');
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'title' | 'createdAt'>('dueDate');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  const handleOpenNewTask = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleQuickFilter = (statusFilter: string) => {
    if (statusFilter === 'all') {
      setSelectedStatus('All');
      setSelectedPriority('All');
    } else if (statusFilter === 'urgent') {
      setSelectedPriority('urgent');
      setSelectedStatus('All');
    } else {
      setSelectedStatus(statusFilter as Status);
      setSelectedPriority('All');
    }
    setViewMode('list');
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedPriority('All');
    setSelectedStatus('All');
  };

  // Filter and Sort Logic
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Search term
      const matchesSearch = 
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

      // Category
      const matchesCategory = selectedCategory === 'All' || task.category === selectedCategory;

      // Priority
      const matchesPriority = selectedPriority === 'All' || task.priority === selectedPriority;

      // Status
      const matchesStatus = selectedStatus === 'All' || task.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
    }).sort((a, b) => {
      if (sortBy === 'dueDate') {
        return a.dueDate.localeCompare(b.dueDate);
      }
      if (sortBy === 'priority') {
        const priorityWeight: Record<Priority, number> = { urgent: 4, high: 3, medium: 2, low: 1 };
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [tasks, searchTerm, selectedCategory, selectedPriority, selectedStatus, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors flex flex-col font-sans">
      {/* Navbar */}
      <Navbar
        onOpenNewTask={handleOpenNewTask}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onResetData={resetToDefault}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Dashboard Stats */}
        <DashboardStats
          tasks={tasks}
          onQuickFilter={handleQuickFilter}
          currentFilter={selectedStatus === 'All' && selectedPriority === 'All' ? 'all' : selectedStatus !== 'All' ? selectedStatus : 'urgent'}
        />

        {/* View Switch / Analytics or Task View */}
        {viewMode === 'analytics' ? (
          <AnalyticsView tasks={tasks} />
        ) : (
          <div className="space-y-6">
            {/* Filter Bar */}
            <TaskFilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedPriority={selectedPriority}
              onPriorityChange={setSelectedPriority}
              selectedStatus={selectedStatus as any}
              onStatusChange={setSelectedStatus as any}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onResetFilters={handleResetFilters}
              totalFiltered={filteredTasks.length}
            />

            {/* Content View: List or Kanban */}
            {viewMode === 'list' ? (
              <TaskList
                tasks={filteredTasks}
                onToggleStatus={toggleTaskStatus}
                onEditTask={handleEditTask}
                onDeleteTask={deleteTask}
                onOpenNewTask={handleOpenNewTask}
              />
            ) : (
              <KanbanBoard
                tasks={filteredTasks}
                onToggleStatus={toggleTaskStatus}
                onUpdateStatus={(id, newStatus) => updateTask(id, { status: newStatus })}
                onEditTask={handleEditTask}
                onDeleteTask={deleteTask}
              />
            )}
          </div>
        )}
      </main>

      {/* Task Modal (Create / Edit) */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={addTask}
        onUpdate={updateTask}
        taskToEdit={taskToEdit}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
              <CheckSquare className="h-4 w-4" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white">TaskPulse Pro</span>
            <span>&copy; {new Date().getFullYear()} — Semua Hak Cipta Dilindungi.</span>
          </div>

          <div className="flex items-center gap-6">
            <span>Dibuat dengan desain modern & responsif</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
