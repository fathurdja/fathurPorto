"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { 
  LayoutDashboard, 
  FolderOpen, 
  Code, 
  Briefcase, 
  User, 
  LogOut,
  Code2
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: FolderOpen, label: "Projects", href: "/dashboard/projects" },
  { icon: Code, label: "Skills", href: "/dashboard/skills" },
  { icon: Briefcase, label: "Experience", href: "/dashboard/experience" },
  { icon: User, label: "Profile", href: "/dashboard/profile" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white dark:bg-dark-card border-r border-tertiary/30 dark:border-dark-border flex flex-col h-full shadow-lg z-10">
      {/* Header */}
      <div className="p-6 border-b border-tertiary/30 dark:border-dark-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
          <Code2 className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-lg text-text-primary dark:text-dark-text tracking-tight">
          Admin <span className="text-primary">Panel</span>
        </span>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-secondary font-medium"
                  : "text-text-secondary dark:text-dark-text-secondary hover:bg-tertiary/20 dark:hover:bg-dark-border"
              }`}
            >
              <item.icon
                className={`w-5 h-5 transition-colors ${
                  isActive
                    ? "text-primary dark:text-secondary"
                    : "text-text-muted group-hover:text-primary dark:group-hover:text-secondary"
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-tertiary/30 dark:border-dark-border">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all font-medium"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
