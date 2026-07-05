import React, { useState } from "react";

const AddTask = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskText.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText.trim(),
      priority: priority,
      status: "todo",
      createdAt: new Date().toISOString(),
    };

    onAddTask(newTask);

    setTaskText("");
    setPriority("medium");
  };

  const priorities = [
    { value: "low", label: "Low", emoji: "🟢", color: "bg-green-500" },
    { value: "medium", label: "Medium", emoji: "🟡", color: "bg-yellow-500" },
    { value: "high", label: "High", emoji: "🔴", color: "bg-red-500" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
      <h2 className="text-lg font-bold text-gray-800 mb-1">
        ➕ Add a New Task
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Type your task, pick a priority, then click "Add Task".
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="e.g. Finish React Sprint 4 project"
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors duration-200 text-gray-700 placeholder-gray-400"
        />

        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">
            Choose Priority:
          </p>
          <div className="flex gap-2">
            {priorities.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setPriority(p.value)}
                className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm border-2 transition-all duration-200 ${
                  priority === p.value
                    ? `${p.color} text-white border-transparent shadow-md scale-105`
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                }`}
              >
                {p.emoji} {p.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <span className="flex items-center justify-center space-x-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Add Task</span>
          </span>
        </button>
      </form>
    </div>
  );
};

export default AddTask;
