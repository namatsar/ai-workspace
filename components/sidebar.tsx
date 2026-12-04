"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CheckSquare, FolderKanban, NotepadText, BotMessageSquare, Settings } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Projects', href: '/projects', icon: FolderKanban },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Notes', href: '/notes', icon: NotepadText },
  { name: 'AI Assistant', href: '/ai', icon: BotMessageSquare },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-64 h-screen bg-[#5B1F5E] text-purple-100 p-6 flex flex-col gap-6 fixed left-0 shadow-md border-r border-purple-950/20">
      <div className="font-extrabold text-white text-xl tracking-wide flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-[#FFD23F] inline-block shadow-sm"></span>
        Orbit
      </div>
      <div className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-xl font-medium transition shadow-sm ${
                isActive
                  ? 'bg-[#FFD23F] text-[#5B1F5E] font-bold shadow-md'
                  : 'hover:bg-[#722A76] hover:text-[#FFD23F] text-purple-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
