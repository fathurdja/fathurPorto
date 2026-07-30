import { getPortfolioData } from "@/lib/data";
import { FolderOpen, Code, Briefcase, ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardOverview() {
  const data = await getPortfolioData();

  const stats = [
    {
      title: "Total Projects",
      value: data.projects.length,
      icon: FolderOpen,
      href: "/dashboard/projects",
      color: "from-blue-500 to-cyan-500",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Total Skills",
      value: data.skills.length,
      icon: Code,
      href: "/dashboard/skills",
      color: "from-primary to-secondary",
      bg: "bg-primary/10 dark:bg-primary/20",
    },
    {
      title: "Experience",
      value: data.experience.length,
      icon: Briefcase,
      href: "/dashboard/experience",
      color: "from-purple-500 to-pink-500",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-text-primary dark:text-dark-text mb-2">
          Dashboard Overview
        </h1>
        <p className="text-text-secondary dark:text-dark-text-secondary">
          Welcome back, {data.profile.name}. Here's what's happening with your portfolio.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-tertiary/30 dark:border-dark-border shadow-sm flex flex-col"
          >
            <div className="flex justify-between items-start mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}
              >
                <stat.icon
                  className={`w-6 h-6 text-transparent bg-clip-text bg-gradient-to-br ${stat.color} stroke-primary`} // Quick hack for icon color using stroke
                  style={{ stroke: "url(#gradient)" }} // Fallback if needed, handled better with standard text colors usually but lucide supports currentColor well
                />
              </div>
              <span className="text-3xl font-bold text-text-primary dark:text-dark-text">
                {stat.value}
              </span>
            </div>
            <div className="mt-auto">
              <h3 className="text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-3">
                {stat.title}
              </h3>
              <Link
                href={stat.href}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary dark:text-secondary hover:opacity-80 transition-opacity"
              >
                Manage
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions / Recent info */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-tertiary/30 dark:border-dark-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-text-primary dark:text-dark-text">
              Profile Summary
            </h2>
            <Link
              href="/dashboard/profile"
              className="text-sm font-medium text-primary dark:text-secondary hover:underline"
            >
              Edit Profile
            </Link>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-text-muted dark:text-dark-text-secondary mb-1">
                Name
              </p>
              <p className="font-medium text-text-primary dark:text-dark-text">
                {data.profile.name}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-muted dark:text-dark-text-secondary mb-1">
                Title
              </p>
              <p className="font-medium text-text-primary dark:text-dark-text">
                {data.profile.title}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-muted dark:text-dark-text-secondary mb-1">
                Email
              </p>
              <p className="font-medium text-text-primary dark:text-dark-text">
                {data.profile.email}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-tertiary/30 dark:border-dark-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-text-primary dark:text-dark-text">
              Public View
            </h2>
          </div>
          <div className="flex flex-col items-center justify-center h-[200px] bg-background dark:bg-dark-bg rounded-xl border border-tertiary/20 dark:border-dark-border border-dashed">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-xl hover:shadow-lg transition-all"
            >
              View Live Portfolio
              <ExternalLink className="w-4 h-4" />
            </Link>
            <p className="mt-4 text-sm text-text-muted text-center max-w-[250px]">
              See how your portfolio looks to visitors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
