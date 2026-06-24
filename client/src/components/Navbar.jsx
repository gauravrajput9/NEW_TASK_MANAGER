import { Link } from "react-router-dom";
import { LogOut, Plus, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import { useAuth } from "@/contexts/AuthContext";

export default function Navbar() {
  const { isAuthenticated, user, logout, isAuthBusy } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <Logo className="size-10" />
          <span className="text-lg font-bold tracking-tight">TaskFlow</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            to="/tasks"
            className="text-sm font-semibold text-muted-foreground transition hover:text-foreground"
          >
            Tasks
          </Link>
          {isAuthenticated && (
            <Link
              to="/profile"
              className="text-sm font-semibold text-muted-foreground transition hover:text-foreground"
            >
              Profile
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 transition hover:border-primary/30 sm:flex"
              >
                <UserRound className="h-4 w-4 text-primary" />
                <span className="max-w-32 truncate text-sm font-medium">
                  {user?.name}
                </span>
              </Link>
              <Button asChild className="shadow-lg shadow-primary/15">
                <Link to="/createTask">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Create Task</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-white/15 bg-white/5"
                onClick={() => logout()}
                disabled={isAuthBusy}
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="outline" className="border-white/15 bg-white/5">
                <Link to="/login">Sign in</Link>
              </Button>
              <Button asChild className="shadow-lg shadow-primary/15">
                <Link to="/register">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
