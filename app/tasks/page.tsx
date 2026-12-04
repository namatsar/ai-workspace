"use client";
import { useState } from 'react';
import { useTasks } from '@/features/tasks/use-tasks';

export default function TasksPage() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask = { id: Date.now().toString(), title: title.trim(), status: 'pending' as const, priority: 'medium' as const };
    addTask(newTask);
    setTitle('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return task.status === 'pending';
    if (filter === 'completed') return task.status === 'completed';
    return true;
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Tasks</h1>
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input className="border p-2 rounded flex-1" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task..." />
        <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded">Add</button>
      </form>
      <div className="flex gap-2 mb-6">
        {(['all', 'pending', 'completed'] as const).map((tab) => {
          const count = tab === 'all' ? tasks.length : tasks.filter(t => t.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded text-sm font-medium capitalize ${
                filter === tab ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>
      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <div className="p-8 text-center text-slate-500 bg-white border border-slate-200 rounded-xl shadow-sm">
            No tasks found.
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between shadow-sm">
              <span className={`text-sm font-medium ${task.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-900'}`}>{task.title}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleTask(task.id)} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg font-medium transition">Toggle</button>
                <button onClick={() => handleDelete(task.id)} className="text-xs bg-rose-50 hover:bg-rose-100 text-rose-600 px-3 py-1.5 rounded-lg font-medium transition">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
