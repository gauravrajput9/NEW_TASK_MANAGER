import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  ListChecks,
  LogOut,
  Mail,
  Plus,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getTasks } from "@/lib/axios";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "./Navbar";
import Logo from "./Logo";
import { keepPreviousData } from "@tanstack/react-query";
import Seo from "./Seo";

const ProfileStat = ({ label, value, icon: Icon, tone = "text-primary" }) => (
  <div className="glass-panel rounded-lg p-5">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-2 text-3xl font-bold">{value}</p>
      </div>
      <span className={`flex size-11 items-center justify-center rounded-lg bg-white/[0.06] ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
    </div>
  </div>
);

export default function Profile() {
  const { user, logout, isAuthBusy } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["tasks", "all"],
    queryFn: () => getTasks("all"),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 2,
  });

  const stats = data?.stats || {
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0,
    progress: 0,
  };
  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <Seo
        title="Profile"
        description="View your TaskFlow profile, account details, and personal task statistics."
        path="/profile"
      />
      <Navbar />
      <main className="app-shell px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <section className="mb-8 grid gap-6 lg:grid-cols-[360px_1fr]">
            <aside className="glass-panel rounded-lg p-6">
              <div className="flex items-center gap-4">
                <div className="flex size-20 items-center justify-center rounded-lg border border-primary/30 bg-primary/15 text-2xl font-bold text-primary shadow-lg shadow-primary/10">
                  {initials || <UserRound className="h-8 w-8" />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                    Profile
                  </p>
                  <h1 className="mt-1 truncate text-3xl font-bold">
                    {user?.name}
                  </h1>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-4 py-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="min-w-0 truncate text-sm text-muted-foreground">
                    {user?.email}
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-4 py-3">
                  <Logo className="size-5" />
                  <span className="text-sm text-muted-foreground">
                    Private TaskFlow workspace
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <Button asChild className="h-10 shadow-lg shadow-primary/15">
                  <Link to="/createTask">
                    <Plus className="h-4 w-4" />
                    Create Task
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="h-10 border-white/15 bg-white/5"
                  onClick={() => logout()}
                  disabled={isAuthBusy}
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </Button>
              </div>
            </aside>

            <section className="glass-panel rounded-lg p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                    Workspace health
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight">
                    {isLoading ? "Loading progress" : `${stats.progress}% complete`}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Your profile is tied to your own tasks and statistics, so
                    the dashboard stays focused on your work only.
                  </p>
                </div>
                <Button asChild variant="outline" className="h-10 border-white/15 bg-white/5">
                  <Link to="/tasks">Open Dashboard</Link>
                </Button>
              </div>

              <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${stats.progress}%` }}
                />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <ProfileStat label="Total tasks" value={stats.total} icon={ListChecks} />
                <ProfileStat label="Completed" value={stats.completed} icon={CheckCircle2} tone="text-emerald-300" />
                <ProfileStat label="Pending" value={stats.pending} icon={Clock3} tone="text-amber-200" />
                <ProfileStat label="High priority" value={stats.highPriority} icon={AlertTriangle} tone="text-red-300" />
              </div>
            </section>
          </section>
        </div>
      </main>
    </>
  );
}
