"use client";
import { useState } from "react";
import { useProjects } from "@/features/projects/use-projects";

export default function ProjectsPage() {
  const { projects, addProject, deleteProject } = useProjects();
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProject({
      id: Date.now().toString(),
      name,
      description: "",
      status: "active",
      createdAt: new Date().toISOString(),
    });
    setName("");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Projects</h1>
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          className="border p-2 rounded flex-1"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New project..."
        />
        <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="p-4 bg-white border rounded shadow-sm flex flex-col gap-2">
            <h3 className="font-bold">{p.name}</h3>
            <span className="text-xs bg-slate-100 px-2 py-1 rounded w-max">{p.status}</span>
            <button onClick={() => deleteProject(p.id)} className="text-xs text-red-500 mt-2">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
