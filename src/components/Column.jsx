import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

const Column = ({ title, status, tasks, onDelete, onEdit, onMove }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  const getColumnConfig = (status) => {
    switch (status) {
      case "todo":
        return {
          bgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
          borderColor: "border-blue-300",
          emoji: "📝",
          hint: "Things you plan to do",
        };
      case "inprogress":
        return {
          bgColor: "bg-gradient-to-br from-purple-50 to-purple-100",
          borderColor: "border-purple-300",
          emoji: "⚡",
          hint: "Currently working on",
        };
      case "done":
        return {
          bgColor: "bg-gradient-to-br from-green-50 to-green-100",
          borderColor: "border-green-300",
          emoji: "🎉",
          hint: "Finished tasks",
        };
      default:
        return {
          bgColor: "bg-gray-50",
          borderColor: "border-gray-300",
          emoji: "📌",
          hint: "",
        };
    }
  };

  const config = getColumnConfig(status);
  const taskCount = tasks.length;

  return (
    <div
      className={`rounded-xl shadow-lg border-2 transition-all duration-300 ${config.bgColor} ${
        config.borderColor
      } ${isOver ? "ring-4 ring-primary ring-opacity-50 scale-105" : ""}`}
    >
      <div className="p-4 border-b-2 border-gray-200">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-xl font-bold text-gray-800">
            {config.emoji} {title}
          </h2>
          <span className="bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700 shadow-sm">
            {taskCount}
          </span>
        </div>
        <p className="text-xs text-gray-500">{config.hint}</p>
      </div>

      <div
        ref={setNodeRef}
        className="p-4 min-h-[500px] max-h-[calc(100vh-300px)] overflow-y-auto space-y-3"
      >
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <span className="text-5xl mb-3">📭</span>
              <p className="text-base font-medium">Nothing here yet</p>
              <p className="text-sm mt-1 text-center px-4">
                Drag a task here, or move one using its card
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={onDelete}
                onEdit={onEdit}
                onMove={onMove}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
};

export default Column;
