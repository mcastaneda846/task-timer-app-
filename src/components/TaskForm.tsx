type TaskFormProps = {
  valueInput: string;
  setValueInput: React.Dispatch<React.SetStateAction<string>>;
  createTask: () => void;
};

function TaskForm({ valueInput, setValueInput, createTask }: TaskFormProps) {
  return (
    <div>
      <input
        value={valueInput}
        onChange={(e) => setValueInput(e.target.value)}
        type="text"
        placeholder="Escribe una nueva tarea"
      />

      <button onClick={createTask}>+ Crear</button>
    </div>
  );
}

export default TaskForm;
