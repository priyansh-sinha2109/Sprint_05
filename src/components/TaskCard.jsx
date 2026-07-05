import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const TaskCard = ({ task, onDelete, onEdit, onMove }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getPriorityConfig = (priority) => {
    switch (priority) {
      case "high":
        return {
          color: "bg-red-100 text-red-700 border-red-200",
          label: "High",
          icon: "🔴",
        };
      case "medium":
        return {
          color: "bg-yellow-100 text-yellow-700 border-yellow-200",
          label: "Medium",
          icon: "🟡",
        };
      case "low":
        return {
          color: "bg-green-100 text-green-700 border-green-200",
          label: "Low",
          icon: "🟢",
        };
      default:
        return {
          color: "bg-gray-100 text-gray-700 border-gray-200",
          label: "None",
          icon: "⚪",
        };
    }
  };

  const priorityConfig = getPriorityConfig(task.priority);

  const handleSaveEdit = () => {
    if (editText.trim() === "") {
      alert("Task cannot be empty");
      return;
    }
    onEdit(task.id, editText.trim());
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  const statusLabels = {
    todo: "📝 To Do",
    inprogress: "⚡ In Progress",
    done: "🎉 Done",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 border-l-4 ${
        task.priority === "high"
          ? "border-danger"
          : task.priority === "medium"
            ? "border-warning"
            : "border-success"
      } ${isDragging ? "opacity-50 rotate-2" : ""}`}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${priorityConfig.color}`}
          >
            {priorityConfig.icon} {priorityConfig.label} Priority
          </span>

          <button
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 transition-colors p-1"
            title="Drag to move"
          >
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
                d="M4 8h16M4 16h16"
              />
            </svg>
          </button>
        </div>

        {isEditing ? (
          <div className="mb-3">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyPress}
              className="w-full px-3 py-2 border-2 border-primary rounded-lg focus:outline-none text-gray-700"
              autoFocus
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleSaveEdit}
                className="flex-1 px-3 py-1 bg-success text-white text-sm rounded-lg hover:bg-green-600 transition-colors"
              >
                ✅ Save
              </button>
              <button
                onClick={handleCancelEdit}
                className="flex-1 px-3 py-1 bg-gray-400 text-white text-sm rounded-lg hover:bg-gray-500 transition-colors"
              >
                ✖ Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="text-gray-800 mb-4 leading-relaxed font-medium">
            {task.text}
          </p>
        )}

        {!isEditing && (
          <div className="space-y-2">
            <div>
              <label className="text-xs text-gray-500 font-medium mb-1 block">
                Move to:
              </label>
              <select
                value={task.status}
                onChange={(e) => onMove(task.id, e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-sm text-gray-700 bg-white cursor-pointer focus:outline-none focus:border-primary"
              >
                <option value="todo">{statusLabels.todo}</option>
                <option value="inprogress">{statusLabels.inprogress}</option>
                <option value="done">{statusLabels.done}</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 px-3 py-2 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 transition-all duration-200 transform hover:scale-105 font-medium flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Edit
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="flex-1 px-3 py-2 bg-danger text-white text-sm rounded-lg hover:bg-red-600 transition-all duration-200 transform hover:scale-105 font-medium flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 rounded-b-lg">
        <p className="text-xs text-gray-500">
          Created:{" "}
          {new Date(task.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
};

export default TaskCard;
