import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Sidebar from "@/components/ui/Sidebar";

export const metadata = {
  title: "Dashboard | Fathur Rahman Portfolio",
  description: "Admin dashboard to manage portfolio content",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-background dark:bg-dark-bg overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        <main className="p-8 lg:p-12 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
