import { CheckCircle2, XCircle, Loader2, ExternalLink, Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type TaskStatus = "pending" | "running" | "completed" | "failed";

export interface TaskCardProps {
  title: string;
  status: TaskStatus;
  description?: string;
  onExecute?: () => void;
  onCancel?: () => void;
}

const statusConfig = {
  pending: {
    icon: Play,
    color: "text-muted-foreground",
    bgColor: "bg-muted",
    label: "Pending",
  },
  running: {
    icon: Loader2,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    label: "Running",
  },
  completed: {
    icon: CheckCircle2,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    label: "Completed",
  },
  failed: {
    icon: XCircle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    label: "Failed",
  },
};

export function TaskCard({
  title,
  status,
  description,
  onExecute,
  onCancel,
}: TaskCardProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className="p-4 hover-elevate" data-testid={`task-card-${status}`}>
      <div className="flex items-start gap-3">
        <div className={cn("p-2 rounded-md", config.bgColor)}>
          <Icon
            className={cn(
              "h-5 w-5",
              config.color,
              status === "running" && "animate-spin"
            )}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-medium text-sm" data-testid="text-task-title">
              {title}
            </h4>
            <span
              className={cn("text-xs font-medium px-2 py-0.5 rounded", config.bgColor, config.color)}
              data-testid="text-task-status"
            >
              {config.label}
            </span>
          </div>

          {description && (
            <p className="text-sm text-muted-foreground mb-3" data-testid="text-task-description">
              {description}
            </p>
          )}

          <div className="flex gap-2">
            {status === "pending" && onExecute && (
              <Button
                size="sm"
                variant="default"
                onClick={onExecute}
                data-testid="button-execute-task"
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Execute
              </Button>
            )}
            {status === "running" && onCancel && (
              <Button
                size="sm"
                variant="outline"
                onClick={onCancel}
                data-testid="button-cancel-task"
              >
                Cancel
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
