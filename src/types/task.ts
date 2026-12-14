export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'todo' | 'in_progress' | 'completed';
export type Category = 'Work' | 'Personal' | 'Study' | 'Health' | 'Finance';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  category: Category;
  dueDate: string; // YYYY-MM-DD
  estimatedHours?: number;
  tags: string[];
  createdAt: string;
}

export const INITIAL_TASKS: Task[] = [
  {
    id: 't-1',
    title: 'Merancang Desain UI/UX Redesign Q3',
    description: 'Membuat wireframe dan high-fidelity mockup untuk dashboard baru dengan tema modern indigo.',
    priority: 'high',
    status: 'in_progress',
    category: 'Work',
    dueDate: '2025-04-15',
    estimatedHours: 8,
    tags: ['UI/UX', 'Figma', 'Design'],
    createdAt: '2025-04-01',
  },
  {
    id: 't-2',
    title: 'Review Laporan Keuangan Bulanan',
    description: 'Menganalisis pengeluaran server, SaaS, dan anggaran operasional tim Q1.',
    priority: 'urgent',
    status: 'todo',
    category: 'Finance',
    dueDate: '2025-04-10',
    estimatedHours: 3,
    tags: ['Finance', 'Budget'],
    createdAt: '2025-04-02',
  },
  {
    id: 't-3',
    title: 'Olahraga Kardio & Gym (3x Seminggu)',
    description: 'Sesi latihan kebugaran rutin di pusat kebugaran terdekat pukul 07.00 pagi.',
    priority: 'medium',
    status: 'completed',
    category: 'Health',
    dueDate: '2025-04-05',
    estimatedHours: 2,
    tags: ['Fitness', 'Health'],
    createdAt: '2025-03-28',
  },
  {
    id: 't-4',
    title: 'Mempelajari Advanced React Server Components',
    description: 'Menyelesaikan modul kursus online mengenai arsitektur frontend modern dan optimasi performa.',
    priority: 'low',
    status: 'todo',
    category: 'Study',
    dueDate: '2025-04-20',
    estimatedHours: 12,
    tags: ['React', 'Learning'],
    createdAt: '2025-04-03',
  },
  {
    id: 't-5',
    title: 'Meeting Koordinasi Tim Mingguan',
    description: 'Sinkronisasi progres sprint mingguan bersama tim engineering dan product manager.',
    priority: 'high',
    status: 'completed',
    category: 'Work',
    dueDate: '2025-04-06',
    estimatedHours: 1,
    tags: ['Meeting', 'Agile'],
    createdAt: '2025-04-04',
  },
];
