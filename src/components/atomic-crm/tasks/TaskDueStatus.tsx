import { cn } from "@/lib/utils";
import { useTranslate } from "ra-core";
import { getTaskDueStatus, isDone } from "./tasksPredicate";
import type { TaskDueStatusType } from "./tasksPredicate";

type TaskDueStatusProps = {
  dueDate: string;
  doneDate: string | null;
  className?: string;
};

const getStatusStyles = (status: TaskDueStatusType) => {
  switch (status) {
    case "overdue":
      return "text-destructive font-medium";
    case "today":
      return "text-chart-5 font-medium";
    case "upcoming":
    default:
      return "text-muted-foreground";
  }
};

const getStatusDotColor = (status: TaskDueStatusType) => {
  switch (status) {
    case "overdue":
      return "hsl(var(--destructive))";
    case "today":
      return "hsl(var(--chart-5))";
    case "upcoming":
    default:
      return "hsl(var(--muted-foreground))";
  }
};

export const TaskDueStatus = ({
  dueDate,
  doneDate,
  className,
}: TaskDueStatusProps) => {
  const translate = useTranslate();
  const taskIsDone = isDone({ due_date: dueDate, done_date: doneDate });
  const status = getTaskDueStatus(dueDate, taskIsDone);

  const dateObj = new Date(dueDate);
  const dateString = dateObj.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

  let statusLabel = "";
  if (status === "overdue") {
    statusLabel = translate("resources.tasks.filters.overdue", {
      _: "Overdue",
    });
  } else if (status === "today") {
    statusLabel = translate("resources.tasks.filters.today", { _: "Today" });
  }

  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      {statusLabel && (
        <span
          className={cn(
            "inline-flex items-center",
            getStatusStyles(status)
          )}
        >
          <span
            className="w-1.5 h-1.5 rounded-full mr-1"
            style={{ backgroundColor: getStatusDotColor(status) }}
          />
          {statusLabel}
          {status === "today" && <span className="mx-1">·</span>}
        </span>
      )}
      <span
        className={cn(
          taskIsDone ? "line-through" : "",
          getStatusStyles(status)
        )}
      >
        {dateString}
      </span>
    </span>
  );
};
