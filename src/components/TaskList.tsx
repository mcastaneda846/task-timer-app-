import Card from "./Card";
import type { CardProps } from "../types/task";

type TaskListProps = {
  tasks: CardProps[];
};

function TaskList({ tasks }: TaskListProps) {
  return (
    <div>
      {tasks.map((task, index) => (
        <Card
          key={index}
          title={task.title}
          state={task.state}
          time={task.time}
        />
      ))}
    </div>
  );
}

export default TaskList;
