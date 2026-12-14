import { useState, useEffect } from 'react';
import { Task, INITIAL_TASKS } from '../types/task';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskpulse_tasks_v1', INITIAL_TASKS);

  const addTask = (newTaskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, updatedData: Partial<Task>) => {
    setTasks(prev => prev.map(task => (task.id === id ? { ...task, ...updatedData } : task)));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === id) {
          const nextStatus = task.status === 'completed' ? 'todo' : 'completed';
          return { ...task, status: nextStatus };
        }
        return task;
      })
    );
  };

  const resetToDefault = () => {
    setTasks(INITIAL_TASKS);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    resetToDefault,
  };
}
