import { TaskCard } from "../TaskCard";

export default function TaskCardExample() {
  return (
    <div className="p-6 space-y-4 bg-background max-w-md">
      <TaskCard
        title="Open YouTube"
        status="completed"
        description="Opening YouTube in a new browser tab"
      />
      <TaskCard
        title="Play Music"
        status="running"
        description="Searching for music to play..."
      />
      <TaskCard
        title="Set Reminder"
        status="pending"
        description="Will set a reminder for 3pm"
        onExecute={() => console.log("Execute task")}
      />
    </div>
  );
}
