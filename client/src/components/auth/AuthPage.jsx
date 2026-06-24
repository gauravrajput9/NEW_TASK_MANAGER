import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Loader2, LockKeyhole, Mail, UserRound } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Logo from "../Logo";
import { useAuth } from "@/contexts/AuthContext";
import Seo from "../Seo";

export default function AuthPage({ mode = "login" }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isAuthBusy, login, register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const from = location.state?.from?.pathname || "/tasks";

  if (isAuthenticated) {
    return <Navigate to="/tasks" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      if (isRegister) {
        await register(form);
        toast.success("Account created");
      } else {
        await login({ email: form.email, password: form.password });
        toast.success("Welcome back");
      }
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <main className="app-shell flex min-h-screen items-center px-4 py-10">
      <Seo
        title={isRegister ? "Create account" : "Sign in"}
        description="Access your private TaskFlow workspace and continue managing your personal tasks."
        path={isRegister ? "/register" : "/login"}
      />
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
        <section className="max-w-2xl">
          <Link to="/" className="mb-8 inline-flex items-center gap-3">
            <Logo className="size-11" />
            <span className="text-xl font-bold tracking-tight">TaskFlow</span>
          </Link>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Personal workspace
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
            Every task belongs to the right person.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            Sign in to see only your tasks, completion metrics, priority load,
            and progress across your active work.
          </p>
        </section>

        <section className="glass-panel rounded-lg p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              {isRegister ? "Create account" : "Sign in"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {isRegister
                ? "Start with a private task workspace."
                : "Continue to your task dashboard."}
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {isRegister && (
              <label className="block space-y-2">
                <span className="text-sm font-medium">Name</span>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    className="h-11 border-white/10 bg-white/[0.04] pl-10"
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    required
                    minLength={2}
                    placeholder="Avery Stone"
                  />
                </div>
              </label>
            )}

            <label className="block space-y-2">
              <span className="text-sm font-medium">Email</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="h-11 border-white/10 bg-white/[0.04] pl-10"
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  required
                  placeholder="you@example.com"
                />
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium">Password</span>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="h-11 border-white/10 bg-white/[0.04] pl-10"
                  type="password"
                  value={form.password}
                  onChange={(event) =>
                    setForm({ ...form, password: event.target.value })
                  }
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                />
              </div>
            </label>

            <Button
              type="submit"
              size="lg"
              className="h-11 w-full shadow-xl shadow-primary/15"
              disabled={isAuthBusy}
            >
              {isAuthBusy && <Loader2 className="h-4 w-4 animate-spin" />}
              {isRegister ? "Create account" : "Sign in"}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {isRegister ? "Already have an account?" : "New to TaskFlow?"}{" "}
            <Link
              to={isRegister ? "/login" : "/register"}
              className="font-semibold text-primary hover:underline"
            >
              {isRegister ? "Sign in" : "Create one"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
