import React, { useState } from "react";

export default function TodoList() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!todo.trim()) return;
    setTodos([...todos, { text: todo, done: false }]);
    setTodo("");
  };

  const toggleDone = (index) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    setTodos(newTodos);
  };

  return (
    <div className="p-4 border rounded-lg shadow bg-white">
      <h2 className="text-xl font-semibold mb-3">Todo List</h2>
      <div className="flex gap-2">
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Enter todo"
          className="flex-1 p-2 border rounded"
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </div>
      <div className="mt-4 space-y-2">
        {todos.map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-2 p-2 border rounded bg-gray-50"
          >
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleDone(i)}
            />
            <span className={t.done ? "line-through text-gray-500" : ""}>
              {t.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
