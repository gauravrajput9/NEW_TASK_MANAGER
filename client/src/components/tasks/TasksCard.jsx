import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";

const priorityStyles = {
  high: "border-red-400/25 bg-red-500/15 text-red-100",
  medium: "border-amber-300/25 bg-amber-400/15 text-amber-100",
  low: "border-emerald-300/25 bg-emerald-400/15 text-emerald-100",
};

export function TaskCard({ task, onDelete, onComplete }) {
  const navigate = useNavigate();
  if (!task) return null;

  return (
    <Card className="glass-panel h-full w-full rounded-lg transition-all duration-200 hover:-translate-y-1 hover:border-primary/30">
      <CardHeader>
        <CardTitle className="line-clamp-2 text-lg font-semibold text-foreground">
          {task.title}
        </CardTitle>

        <CardDescription className="line-clamp-3 min-h-12 leading-6 text-muted-foreground">
          {task.description}
        </CardDescription>

        <div className="mt-3 flex flex-wrap gap-2">
          <Badge className={`border ${priorityStyles[task.priority] || priorityStyles.medium}`}>
            {task.priority.toUpperCase()}
          </Badge>

          <Badge
            className={
              task.completed
                ? "border border-emerald-400/30 bg-emerald-400/15 text-emerald-100"
                : "border border-amber-300/30 bg-amber-300/15 text-amber-100"
            }
          >
            {task.completed === true ? "Completed" : "pending"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4 text-primary" />
          Due Date:{" "}
          <span className="text-foreground">
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        </p>
      </CardContent>

      <CardFooter className="mt-auto flex flex-wrap justify-between gap-3 border-white/10 bg-white/[0.03]">
        <Button
          variant="outline"
          className="border-red-400/30 bg-red-400/10 text-red-100 hover:bg-red-500/20"
          onClick={() => onDelete(task._id)}
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>

        {!task.completed && (
          <Button
            className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
            onClick={() => onComplete(task._id)}
          >
            <Check className="h-4 w-4" />
            Mark Done
          </Button>
        )}
        <Button onClick={() => navigate(`/tasks/edit/${task._id}`)}>
          <Pencil className="h-4 w-4" />
          Edit
        </Button>
      </CardFooter>
    </Card>
  );
}
