import { useEffect, useState } from "react";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createTask, getTaskById, updateTask } from "@/lib/axios";
import { ClipboardList, Filter, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import Navbar from "../Navbar";
import { useQueryClient } from "@tanstack/react-query";
import { getCachedTaskById } from "@/lib/queryCache";

const CreateTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isEditMode = !!id;

  const [completeTask, setCompleteTask] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
  });

  const { data: task } = useQuery({
    queryKey: ["task", id],
    queryFn: () => getTaskById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    initialData: () => getCachedTaskById(queryClient, id),
  });

  useEffect(() => {
    if (!task) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompleteTask({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate?.split("T")[0] || "",
    });
  }, [task]);

  const createTaskMutation = useMutation({
    mutationFn: createTask,

    onSuccess: (data) => {
      toast.success("Created Task Successfully");
      navigate("/tasks");
      console.log("Created:", data);
    },

    onError: (error) => {
      console.log(error);
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: (taskData) => updateTask(taskData),

    onSuccess: () => {
      navigate("/tasks");
      toast.success("Task Updated Successfully");
    },

    onError: (error) => {
      console.log("ERROR:", error);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Mutation data: ", completeTask);
    if (isEditMode) {
      updateTaskMutation.mutate({
        id,
        ...completeTask,
      });
    } else {
      createTaskMutation.mutate(completeTask);
    }
  };

  return (
    <>
      <Navbar />
      <div className="app-shell px-4 py-10">
        <div className="container mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-primary shadow-lg shadow-primary/10">
            <ClipboardList className="h-6 w-6" />
          </span>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {isEditMode ? "Edit Task" : "Create A New Task"}
          </h1>

          <p className="mt-3 text-muted-foreground">
            Organize your work, set priorities, and stay productive.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div className="glass-panel rounded-lg p-6">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>

                <Input
                  className="h-11 border-white/10 bg-white/[0.04]"
                  placeholder="Enter the New Task..."
                  value={completeTask.title}
                  onChange={(e) =>
                    setCompleteTask({
                      ...completeTask,
                      title: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>

                <Textarea
                  className="min-h-40 border-white/10 bg-white/[0.04]"
                  placeholder="Enter Your Task Description..."
                  value={completeTask.description}
                  onChange={(e) =>
                    setCompleteTask({
                      ...completeTask,
                      description: e.target.value,
                    })
                  }
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Priority</label>

                  <Select
                    value={completeTask.priority}
                    onValueChange={(value) =>
                      setCompleteTask({
                        ...completeTask,
                        priority: value,
                      })
                    }
                  >
                    <SelectTrigger className="h-11 w-full border-white/10 bg-white/[0.04]">
                      <SelectValue placeholder="Select Priority" />
                    </SelectTrigger>

                    <SelectContent className="border border-white/10 bg-popover/95 backdrop-blur-xl">
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Due Date</label>

                  <Input
                    type="date"
                    className="h-11 border-white/10 bg-white/[0.04]"
                    value={completeTask.dueDate}
                    onChange={(e) =>
                      setCompleteTask({
                        ...completeTask,
                        dueDate: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-11 w-full shadow-xl shadow-primary/15"
                disabled={
                  createTaskMutation.isPending || updateTaskMutation.isPending
                }
              >
                {isEditMode ? (
                  updateTaskMutation.isPending ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Updating...</span>
                    </>
                  ) : (
                    "Update Task"
                  )
                ) : createTaskMutation.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  "Create Task"
                )}
              </Button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="glass-panel sticky top-20 rounded-lg p-6">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                <Filter className="h-5 w-5 text-primary" />
                Filter Tasks
              </h2>

              <div className="flex flex-col gap-3">
                <Link to="/tasks?status=all">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/15 bg-white/5"
                  >
                    All Tasks
                  </Button>
                </Link>

                <Link to="/tasks?status=completed">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/15 bg-white/5"
                  >
                    Completed
                  </Button>
                </Link>

                <Link to="/tasks?status=pending">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-white/15 bg-white/5"
                  >
                    Pending
                  </Button>
                </Link>
              </div>
            </div>

            <Link to="/tasks">
              <Button className="w-full shadow-lg shadow-primary/15">
                View All Tasks
              </Button>
            </Link>
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default CreateTask;
