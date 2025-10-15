import React, { useState, useEffect } from "react";
import assignments from "./assigments.json";

 function Todolist() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: task,
      date: date || new Date().toISOString().split("T")[0],
      done: false,
    };
    setTasks([...tasks, newTask]);
    setTask("");
    setDate("");
  };

  const toggleDone = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editText } : t)));
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-pink-200 via-purple-200 to-orange-100 p-4">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 w-full max-w-md border border-purple-200">
        <h2 className="text-center text-3xl font-extrabold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
          Student Task Manager
        </h2>

        {/* Input + Date + Add Button */}
        <div className="flex flex-col gap-3 mt-6">
          <input
            type="text"
            placeholder="Enter new task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-400 transition"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-400 transition"
          />
          <button
            onClick={addTask}
            className="bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md transition"
          >
            Add Task
          </button>
        </div>

        {/* Tasks Section */}
        <h3 className="mt-8 text-lg font-semibold text-gray-700">Tasks</h3>
        <div className="mt-3 space-y-3">
          {tasks.length === 0 ? (
            <p className="text-gray-400 italic">No tasks yet...</p>
          ) : (
            tasks.map((t) => (
              <div
                key={t.id}
                className={`flex justify-between items-center px-4 py-3 border rounded-2xl shadow-sm transition-all ${
                  t.done
                    ? "bg-gradient-to-r from-green-100 to-green-50 border-green-200"
                    : "bg-gradient-to-r from-purple-50 to-orange-50 border-purple-500"
                }`}
              >
                <div className="flex flex-col">
                  {editingId === t.id ? (
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="px-2 py-1 border border-gray-300 rounded-md outline-none"
                    />
                  ) : (
                    <span
                      className={`text-gray-800 font-medium ${
                        t.done ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {t.text}
                    </span>
                  )}
                  <span className="text-xs text-gray-500">{t.date}</span>
                </div>

                <div className="flex gap-2">
                  {editingId === t.id ? (
                    <button
                      onClick={() => saveEdit(t.id)}
                      className="bg-green-500 hover:bg-green-600 text-white text-sm px-3 py-1 rounded-md shadow-sm transition"
                    >
                      Save
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => toggleDone(t.id)}
                        className={`text-white text-sm px-3 py-1 rounded-md shadow-sm transition ${
                          t.done
                            ? "bg-gray-400 hover:bg-gray-500"
                            : "bg-green-400 hover:bg-green-600"
                        }`}
                      >
                        {t.done ? "Undo" : "Done"}
                      </button>
                      <button
                        onClick={() => startEdit(t.id, t.text)}
                        className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded-md shadow-sm transition"
                      >
                        Edit
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => removeTask(t.id)}
                    className="bg-gradient-to-r from-purple-600 to-orange-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md shadow-sm transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
export default Todolist;