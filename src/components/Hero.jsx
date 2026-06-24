import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  LayoutList,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Logo from "./Logo";

const heroTasks = [
  ["Ship auth flow", "High", "Today", "bg-red-500/15 text-red-100 border-red-400/25"],
  ["Review sprint board", "Medium", "Thu", "bg-amber-400/15 text-amber-100 border-amber-300/25"],
  ["Plan weekly focus", "Low", "Fri", "bg-emerald-400/15 text-emerald-100 border-emerald-300/25"],
];

export default function Hero() {
  const { isAuthenticated, user } = useAuth();

  return (
    <section className="app-shell overflow-hidden">
      <div className="container mx-auto grid min-h-[calc(100vh-4rem)] items-center gap-8 px-4 py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_460px] lg:py-10">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary shadow-lg shadow-primary/10">
            <CheckCircle2 className="h-4 w-4" />
            Private tasks. Clear progress. Less drift.
          </span>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[0.96] tracking-tight text-balance md:text-6xl lg:text-6xl">
            TaskFlow turns scattered work into a sharp daily command center.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Sign in to get a personal task workspace with user-specific tasks,
            priority signals, completion stats, and progress that is impossible
            to miss.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 px-5 shadow-xl shadow-primary/15">
              <Link to={isAuthenticated ? "/createTask" : "/register"}>
                {isAuthenticated ? "Create Task" : "Get Started"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-white/15 bg-white/5 px-5"
            >
              <Link to={isAuthenticated ? "/tasks" : "/login"}>
                {isAuthenticated ? "View Tasks" : "Preview Dashboard"}
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              [ShieldCheck, "Secure sessions"],
              [BarChart3, "Live task stats"],
              [Zap, "Fast focus flow"],
            ].map(([Icon, label]) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3"
              >
                <Icon className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="hero-preview rounded-lg p-4 md:p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Logo className="size-10" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    {isAuthenticated ? `${user?.name}'s workspace` : "Today"}
                  </p>
                  <h2 className="text-xl font-semibold">Focus Queue</h2>
                </div>
              </div>
              <span className="rounded-lg bg-accent/15 p-2 text-accent">
                <Sparkles className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ["12", "Total"],
                ["8", "Done"],
                ["4", "Open"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
                  <p className="text-xl font-bold">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Weekly progress</p>
                <p className="text-sm font-bold text-primary">72%</p>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full w-[72%] rounded-full bg-primary" />
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {heroTasks.map(([title, priority, due, className]) => (
                <div
                  key={title}
                  className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <LayoutList className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium">{title}</p>
                      <p className="text-xs text-muted-foreground">Due {due}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-md border px-2 py-1 text-xs font-semibold ${className}`}>
                    {priority}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-4 rounded-lg border border-primary/20 bg-primary/10 p-3.5">
              <div>
                <p className="text-sm font-semibold">Next best action</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Finish the highest-impact task first.
                </p>
              </div>
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
