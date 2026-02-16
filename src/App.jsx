import { useState } from "react";
// import { MdAddTask } from "react-icons/md";

function App() {
  const [taskId, setTaskId] = useState(1);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskContent, setTaskContent] = useState("");
  const [todo, setTodo] = useState([]);
  const [editId, setEditId] = useState(null);

  const addTodo = (e) => {
    e.preventDefault();
    if (taskTitle === "" || taskContent === "") {
      alert("please provide all details.");
    }
    if (editId !== null) {
      const updatedTodos = todo.map((item) =>
        item.taskId === editId ? { ...item, taskTitle, taskContent } : item,
      );
      setTodo(updatedTodos);
      setEditId(null);
      setTaskId(getNextId());
      localStorage.setItem("editedData",JSON.stringify(updatedTodos))
    } else {
      setTodo([
        ...todo,
        { taskId, taskTitle, taskContent, isCompleted: false },
      ]);
      setTaskId(taskId + 1);
    }
    setTaskTitle("");
    setTaskContent("");
    localStorage.setItem("tododata", JSON.stringify(todo))
  };

  const toggleComplete = (id) => {
    const updatedTodos = todo.map((item) =>
      item.taskId === id ? { ...item, isCompleted: !item.isCompleted } : item,
    );

    setTodo(updatedTodos);
    console.log(updatedTodos);
  }; 

  const handleEdit = (item) => {
    setEditId(item.taskId);
    setTaskId(item.taskId);
    setTaskTitle(item.taskTitle);
    setTaskContent(item.taskContent);
  };

  const getNextId = () => {
    if (todo.length === 0) return 1;
    return Math.max(...todo.map((t) => t.taskId)) + 1;
  };

  const deleteTodo = (id) => {
    const filteredData = todo.filter((item) => item.taskId !== id);
    setTodo(filteredData);
  };

  const deleteAll = () => {
    if (todo.length === 0) {
      alert("No tasks to delete.");
      return;
    }
    if (!window.confirm("Are you sure you want to delete ALL tasks?")) {
      return;
    }
    setTodo([]);
    setTaskId(1);
    setEditId(null);
  };

  const fetchData = localStorage.getItem("editedData")

  console.log(JSON.parse(fetchData))

  return (
    <>
      <div className="flex flex-col m-10 p-10">
        <h2 className="font-bold text-lg">Todo List</h2>
        <div className="flex justify-between items-center gap-2 mb-10">
          <label>Add Id:</label>
          <input
            className="bg-gray-100 pl-4 rounded-lg"
            onChange={(e) => setTaskId(e.target.value)}
            value={taskId}
            type="number"
            readOnly
          />
          <label>Add Title:</label>
          <input
            className="bg-gray-100 rounded-lg pl-4"
            onChange={(e) => setTaskTitle(e.target.value)}
            type="text"
            placeholder="tasks-title"
            value={taskTitle}
          />
          <label>Add Content:</label>
          <input
            className="bg-gray-100 rounded-lg pl-4"
            onChange={(e) => setTaskContent(e.target.value)}
            type="text"
            placeholder="tasks-content"
            value={taskContent}
          />
          <button
            className="bg-orange-300 rounded-lg p-2"
            onClick={(e) => addTodo(e)}
          >
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>
        <div className="rounded-lg border border-solid p-5 border-gray-200 bg-gray-100">
          <h2 className="font-bold text-lg underline">Tasks List</h2>
          <div className="grid grid-cols-5 gap-4 font-semibold">
            <p className="underline">SN</p>
            <p className="underline">Title</p>
            <p className="underline">Details</p>
            <p className="underline">Status</p>

            <p className="underline">Action</p>
          </div>
          <div className="flex flex-col gap-5">
            {todo.length === 0 ? (
              <p className="flex justify-center p-20 text-gray-500 italic">
                No task for today
              </p>
            ) : (
              todo.map((item) => (
                <div
                  className="grid grid-cols-5 gap-4 items-center"
                  key={item.taskId}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={item.isCompleted}
                      onChange={() => toggleComplete(item.taskId)}
                    />
                    <span>{item.taskId}</span>
                  </div>
                  <p
                    className={
                      item.isCompleted ? "line-through text-gray-400" : ""
                    }
                  >
                    {item.taskTitle}
                  </p>

                  <p
                    className={
                      item.isCompleted ? "line-through text-gray-400" : ""
                    }
                  >
                    {item.taskContent}
                  </p>

                  <p className="text-sm">
                    {item.isCompleted ? "Completed" : "Pending"}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-blue-300 p-2 rounded-md"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(item.taskId)}
                      className="bg-red-300 p-2 rounded-md"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <button
          onClick={deleteAll}
          className="bg-red-600 text-white px-4 py-2 rounded-md mt-4 hover:bg-red-700"
        >
          Delete All
        </button>
      </div>
    </>
  );
}
export default App;
