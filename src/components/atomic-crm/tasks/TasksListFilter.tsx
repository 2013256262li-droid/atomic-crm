import { cn } from "@/lib/utils";
import {
  ListContextProvider,
  ResourceContextProvider,
  useList,
  useTranslate,
} from "ra-core";

import { TasksIterator } from "./TasksIterator";

type TaskListVariant = "overdue" | "today" | "upcoming";

type TaskListProps = {
  tasks: any[];
  title: string;
  showContact?: boolean;
  isMobile: boolean;
  variant?: TaskListVariant;
};

const getVariantStyles = (variant: TaskListVariant) => {
  switch (variant) {
    case "overdue":
      return "text-destructive font-semibold";
    case "today":
      return "text-chart-5 font-semibold";
    case "upcoming":
    default:
      return "text-muted-foreground font-medium";
  }
};

const getVariantDotColor = (variant: TaskListVariant) => {
  switch (variant) {
    case "overdue":
      return "hsl(var(--destructive))";
    case "today":
      return "hsl(var(--chart-5))";
    case "upcoming":
    default:
      return "hsl(var(--muted-foreground))";
  }
};

export const TaskListFilter = ({
  tasks,
  title,
  showContact,
  isMobile,
  variant = "upcoming",
}: TaskListProps) => {
  const translate = useTranslate();
  const listContext = useList({
    data: tasks,
    resource: "tasks",
    perPage: isMobile ? 10 : 5,
  });

  const { total } = listContext;

  if (!tasks?.length || !total) return null;

  return (
    <div className="flex flex-col gap-2">
      <p
        className={cn(
          "text-xs uppercase tracking-wider mb-2 inline-flex items-center gap-1.5",
          getVariantStyles(variant)
        )}
      >
        {(variant === "overdue" || variant === "today") && (
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: getVariantDotColor(variant) }}
          />
        )}
        {title}
        <span
          className={cn(
            "ml-1 inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-medium",
            variant === "overdue"
              ? "bg-destructive/10 text-destructive"
              : variant === "today"
                ? "bg-chart-5/10 text-chart-5"
                : "bg-muted text-muted-foreground"
          )}
        >
          {total}
        </span>
      </p>
      <ResourceContextProvider value="tasks">
        <ListContextProvider value={listContext}>
          <TasksIterator showContact={showContact} />
        </ListContextProvider>
      </ResourceContextProvider>
      {total > listContext.perPage && (
        <div className="flex justify-center">
          <a
            href="#"
            onClick={(e) => {
              listContext.setPerPage(listContext.perPage + 10);
              e.preventDefault();
            }}
            className="text-sm underline hover:no-underline"
          >
            {translate("crm.common.load_more")}
          </a>
        </div>
      )}
    </div>
  );
};
