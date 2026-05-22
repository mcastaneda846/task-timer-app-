import { useState } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import type { CardProps } from "./types/task";

function App() {
  const [valueInput, setValueInput] = useState("");
  const [tasks, setTasks] = useState<CardProps[]>([]);

  const createTask = () => {
    if (!valueInput.trim()) return; //Para que no se creen tareas vacías, el trim quita espacios al inicio y al final de la palabra

    const newTask: CardProps = {
      title: valueInput,
      state: "pending",
      time: 0,
    };

    setTasks((prev) => [...prev, newTask]); //Se agrega la nueva tarea al arreglo de tareas

    setValueInput("");
  };

  return (
    <div>
      <h1>Task Timer</h1>

      <TaskForm
        valueInput={valueInput}
        setValueInput={setValueInput}
        createTask={createTask}
      />

      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
