import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function TodoApp() {
  const [taskId, setTaskId] = useState(1);
  const [content, setContent] = useState("");
  const [editBtn, setEditBtn]= useState(null)
  const [todo, setTodo] = useState([]);
  

  const addTask = () => {

if (editBtn!== null){
     const updated = todo.map((todo) => (todo.taskId === editBtn ? {...todo,content:content} : todo)); 
     console.log(updated)
// setTodo([...todo, {content: updated}])
setTodo(updated)
setEditBtn(null)
setContent("")
}
else{
 setTaskId(taskId + 1);
    setTodo([...todo, { taskId, content, isCompleted: false }]);
    setContent("");
  };
}
   

  const handleEdit = (item) => {
    setTaskId(item.taskId)
    setContent(item.content)
    setEditBtn(item.taskId)
    // todo.map((todo) => (todo.taskId == item.taskId ? setContent(...inputData) : ""));
  };

  const toggleComplete = (id) => {
    todo.map((item) =>
      item.taskId == id ? [...todo, { isCompleted: !item.isCompleted }] : todo
    );
  };

  const deleteTask = (id) => {
    console.log(id);
    const updateTodo = todo.filter((item) => item.taskId !== id);
    setTodo(updateTodo);
    if (todo.length < 1) {
      setTaskId(0);
    }
  };

  return (
    <>
      <div>
        <div className=" p-5">
          <h1 className=" text-red-600">Todo List</h1>
          <div className="flex  gap-10">
            <p>Task ID:</p> <input type="text" value={taskId} readOnly />
          </div>
          <div className="flex  gap-5">
            <p>Task Content:</p>
            <input
              onChange={(e) => setContent(e.target.value)}
              className="bg-gray-200 rounded-xl "
              type="text"
              value={content}
            />
          </div>
          {editBtn == null? <button
            onClick={(e) => addTask(e)}
            className="bg-blue-600 text-white  px-4 py-1 rounded-sm mt-2 hover:bg-blue-700"
          >
            Add Task
          </button>: <button onClick={(e) => addTask(e)}
            className="bg-blue-600 text-white  px-4 py-1 rounded-sm mt-2 hover:bg-blue-700">Update Task</button>}
        </div>
        <div className="grid grid-cols-5 gap-4">
          {todo.map((item, index) => (
            <div
              key={index}
              className={` rounded-md ${
                item.isCompleted ? "border-2 border-green-500" : ""
              }`}
            >
              <p
                className={`text-xl font-bold text-center bg-blue-400 rounded-t-md ${
                  item.isCompleted ? "line-through" : ""
                } `}
              >
                {item.taskId}
              </p>
              <p
                className={`${
                  item.isCompleted ? "bg-green-200" : ""
                } text-center mt-1 bg-gray-200 pb-2`}
              >
                {item.content}
              </p>
              <div
                className={`flex justify-center gap-10 bg-gray-200 p-2  ${
                  item.isCompleted ? "bg-green-200" : ""
                }`}
              >
                <div className="flex gap-2 items-center ">
                  <label htmlFor="">Completed: </label>
                  <input
                    onChange={() => toggleComplete(item.taskId)}
                    type="checkbox"
                    className="hover:cursor-pointer"
                  />
                </div>
                <button
                  onClick={() => handleEdit(item)}
                  className="text-yellow-600 hover:cursor-pointer "
                >
                  <FaEdit size={18} />
                </button>
                <button
                  onClick={() => deleteTask(item.taskId)}
                  className="text-red-600 hover:cursor-pointer"
                >
                  <MdDelete size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default TodoApp;