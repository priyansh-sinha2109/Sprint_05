import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import SearchBar from "./components/SearchBar";
import Board from "./components/Board";

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const savedTasks = localStorage.getItem("kanban-tasks");
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        setTasks(parsedTasks);
      } catch (error) {
        console.error("Error loading tasks from localStorage:", error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== taskId));
    }
  };

  const handleEditTask = (taskId, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, text: newText } : task,
      ),
    );
  };

  const handleMoveTask = (taskId, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const stats = {
    total: tasks.length,
    todo: tasks.filter((task) => task.status === "todo").length,
    inProgress: tasks.filter((task) => task.status === "inprogress").length,
    done: tasks.filter((task) => task.status === "done").length,
  };

  const statCards = [
    {
      label: "Total Tasks",
      value: stats.total,
      emoji: "📋",
      border: "border-primary",
    },
    {
      label: "To Do",
      value: stats.todo,
      emoji: "📝",
      border: "border-blue-500",
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      emoji: "⚡",
      border: "border-purple-500",
    },
    {
      label: "Done",
      value: stats.done,
      emoji: "🎉",
      border: "border-green-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {statCards.map((card) => (
            <div
              key={card.label}
              className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${card.border}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    {card.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">
                    {card.value}
                  </p>
                </div>
                <div className="text-3xl">{card.emoji}</div>
              </div>
            </div>
          ))}
        </div>

        {tasks.length === 0 && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6 flex items-center gap-3">
            <span className="text-2xl">👋</span>
            <p className="text-blue-800 text-sm font-medium">
              Welcome! Add your first task below to get started.
            </p>
          </div>
        )}

        <AddTask onAddTask={handleAddTask} />

        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <Board
          tasks={filteredTasks}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
          onMove={handleMoveTask}
          setTasks={setTasks}
        />

        {tasks.length > 0 && filteredTasks.length === 0 && (
          <div className="mt-12 text-center">
            <div className="inline-block p-8 bg-white rounded-2xl shadow-lg">
              <span className="text-6xl block mb-4">🔍</span>
              <h3 className="text-2xl font-bold text-gray-700 mb-2">
                No Results Found
              </h3>
              <p className="text-gray-500 mb-6">
                No tasks match your search: "
                <span className="font-semibold">{searchQuery}</span>"
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-all"
              >
                Clear Search
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-600 text-sm">
              © 2024 Task Board. Built with React & Tailwind CSS.
            </p>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <span className="text-gray-500 text-sm">Made with</span>
              <span className="text-red-500 text-xl">❤️</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
