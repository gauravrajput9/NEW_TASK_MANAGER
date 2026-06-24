import { completeTask, deleteTask, getTasks } from "@/lib/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { TaskCard } from "./TasksCard";
import { toast } from "react-toastify";
import { Button } from "../ui/button";
import Navbar from "../Navbar";
import { AlertTriangle, CheckCircle2, Clock3, Home, ListChecks, Plus } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { keepPreviousData } from "@tanstack/react-query";
import Seo from "../Seo";

const filterOptions = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
];

const StatCard = ({ label, value, icon: Icon, tone = "text-primary" }) => (
  <div className="glass-panel rounded-lg p-4">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-2 text-3xl font-bold">{value}</p>
      </div>
      <span className={`flex size-10 items-center justify-center rounded-lg bg-white/[0.06] ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
    </div>
  </div>
);

const TasksList = () => {
  const [params] = useSearchParams();
  const status = params.get("status") || "all";
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const getTasksQuery = useQuery({
    queryKey: ["tasks", status],
    queryFn: () => getTasks(status),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 2,
  });

  const tasks = getTasksQuery.data?.status_tasks || [];
  const stats = getTasksQuery.data?.stats || {
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0,
    progress: 0,
  };

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteTask(id),
    onError: (error) => {
      console.log("Delete TAsk Mutation Error: ", error);
      toast.error(error.message || "Cannot Delete Task");
    },
    onSuccess: () => {
      toast.success("Task Deleted");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const completeMutation = useMutation({
    mutationFn: (id) => completeTask(id),
    onError: (error) => {
      console.log("Complete Task Mutation Error: ", error);
      toast.error(error.message || "Cannot Delete Task");
    },
    onSuccess: () => {
      toast.success("Task Marked As Completed");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const handleDelete = (id) => {
    deleteMutation.mutate(id);
  };
  const handleComplete = (id) => {
    completeMutation.mutate(id);
  };

  return (
    <>
      <Seo
        title="Task Dashboard"
        description="View your private TaskFlow dashboard, task completion progress, and priority breakdown."
        path="/tasks"
      />
      <Navbar />
      <main className="app-shell w-full px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
                {user?.name}'s workspace
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                Task Dashboard
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                A private view of your active tasks, completion rate, and priority load.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/">
                <Button variant="outline" className="h-10 border-white/15 bg-white/5">
                  <Home className="h-4 w-4" />
                  Home
                </Button>
              </Link>

              <Link to="/createTask">
                <Button className="h-10 shadow-lg shadow-primary/15">
                  <Plus className="h-4 w-4" />
                  Create Task
                </Button>
              </Link>
            </div>
          </div>

          <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total tasks" value={stats.total} icon={ListChecks} />
            <StatCard label="Completed" value={stats.completed} icon={CheckCircle2} tone="text-emerald-300" />
            <StatCard label="Pending" value={stats.pending} icon={Clock3} tone="text-amber-200" />
            <StatCard label="High priority" value={stats.highPriority} icon={AlertTriangle} tone="text-red-300" />
          </section>

          <section className="glass-panel mb-6 rounded-lg p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-muted-foreground">Task progress</p>
                <p className="mt-1 text-2xl font-bold">{stats.progress}% complete</p>
              </div>
              <div className="flex rounded-lg border border-white/10 bg-white/[0.04] p-1">
                {filterOptions.map((option) => (
                  <Link key={option.value} to={`/tasks?status=${option.value}`}>
                    <Button
                      size="sm"
                      variant={status === option.value ? "default" : "ghost"}
                      className="h-8 px-3"
                    >
                      {option.label}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${stats.progress}%` }}
              />
            </div>
          </section>

          {getTasksQuery.isLoading ? (
            <div className="glass-panel rounded-lg p-8 text-center text-muted-foreground">
              Loading your tasks...
            </div>
          ) : (
            <ul className="grid gap-5 lg:grid-cols-2">
              {tasks.length === 0 ? (
                <div className="glass-panel col-span-full rounded-lg p-8 text-center">
                  <p className="text-lg font-semibold">
                    No <span className="text-primary">{status.toUpperCase()}</span>{" "}
                    tasks found
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Create a task or switch filters to keep momentum visible.
                  </p>
                </div>
              ) : (
                tasks.map((task) => (
                  <li key={task._id}>
                    <TaskCard
                      task={task}
                      completeMutation={completeMutation}
                      deleteMutation={deleteMutation}
                      onComplete={handleComplete}
                      onDelete={handleDelete}
                    />
                  </li>
                ))
              )}
            </ul>
          )}
        </div>
      </main>
    </>
  );
};

export default TasksList;
