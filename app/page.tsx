"use client";

import Link from "next/link";
import { useTasks } from "@/features/tasks/use-tasks";
import { useProjects } from "@/features/projects/use-projects";
import { useNotes } from "@/features/notes/use-notes";

export default function Dashboard() {
  const { tasks } = useTasks();
  const { projects } = useProjects();
  const { notes } = useNotes();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const activeProjects = projects.filter((p) => p.status === "active").length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const recentTasks = tasks.slice(0, 5);

  const priorityColors: Record<string, string> = {
    low: "bg-slate-100 text-slate-700",
    medium: "bg-amber-50 text-amber-700 border border-amber-200",
    high: "bg-rose-50 text-rose-700 border border-rose-200",
  };

  const statusColors: Record<string, string> = {
    completed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    pending: "bg-slate-100 text-slate-700",
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-500 text-sm">Active Projects</h2>
          <p className="text-3xl font-bold mt-2">{activeProjects}</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-500 text-sm">Total Tasks</h2>
          <p className="text-3xl font-bold mt-2">{totalTasks}</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-500 text-sm">Completed</h2>
          <p className="text-3xl font-bold mt-2">{completedTasks}</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-500 text-sm">Completion</h2>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-slate-900 rounded-full" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-sm font-bold">{progress}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link href="/projects" className="p-6 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition">
          <h3 className="font-bold">Manage Projects</h3>
          <p className="text-sm text-slate-400 mt-1">View and create new project workflows</p>
        </Link>
        <Link href="/tasks" className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-slate-300 transition">
          <h3 className="font-bold">View Tasks</h3>
          <p className="text-sm text-slate-500 mt-1">Manage your pending work items</p>
        </Link>
        <Link href="/notes" className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-slate-300 transition">
          <h3 className="font-bold">My Notes</h3>
          <p className="text-sm text-slate-500 mt-1">{notes.length} notes saved</p>
        </Link>
      </div>

      <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">Recent Tasks</h2>
          <Link href="/tasks" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">
            View all tasks &rarr;
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <div className="py-8 text-center text-slate-500 border border-dashed border-slate-200 rounded-lg">
            <p className="text-sm">No tasks yet.</p>
            <Link href="/tasks" className="text-xs text-slate-900 underline mt-1 inline-block">
              Create a task
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentTasks.map((task) => {
              const project = projects.find((p) => p.id === task.projectId);
              return (
                <div key={task.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium text-sm truncate ${task.status === "completed" ? "line-through text-slate-400" : "text-slate-900"}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                      {project && <span className="font-medium text-slate-700">{project.name}</span>}
                      {project && task.dueDate && <span>&bull;</span>}
                      {task.dueDate && <span>Due: {task.dueDate}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${priorityColors[task.priority] || "bg-slate-100 text-slate-700"}`}>
                      {task.priority}
                    </span>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${statusColors[task.status] || "bg-slate-100 text-slate-700"}`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}