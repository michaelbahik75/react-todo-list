import { useState } from "react";

function chatApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add task
  const addTodo = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      { text: task, completed: false }
    ]);

    setTask("");
  };

  // Toggle checkbox
  const toggleTodo = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  // Delete task
  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Todo Checklist</h2>

      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index} style={{ display: "flex", alignItems: "center" }}>
            
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(index)}
            />

            <span
              style={{
                marginLeft: "8px",
                textDecoration: todo.completed ? "line-through" : "none"
              }}
            >
              {todo.text}
            </span>

            <button
              style={{ marginLeft: "auto" }}
              onClick={() => deleteTodo(index)}
            >
              ❌
            </button>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default chatApp;
