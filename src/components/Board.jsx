import React, { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import Column from "./Column";

const Board = ({ tasks, onDelete, onEdit, onMove, setTasks }) => {
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;
    const activeTask = tasks.find((task) => task.id === activeId);
    if (!activeTask) return;

    const validStatuses = ["todo", "inprogress", "done"];

    if (validStatuses.includes(overId)) {
      if (activeTask.status !== overId) {
        setTasks(
          tasks.map((task) =>
            task.id === activeId ? { ...task, status: overId } : task,
          ),
        );
      }
    } else {
      const overTask = tasks.find((task) => task.id === overId);
      if (!overTask) return;

      if (activeTask.status === overTask.status) {
        const oldIndex = tasks.findIndex((task) => task.id === activeId);
        const newIndex = tasks.findIndex((task) => task.id === overId);
        setTasks(arrayMove(tasks, oldIndex, newIndex));
      } else {
        setTasks(
          tasks.map((task) =>
            task.id === activeId ? { ...task, status: overTask.status } : task,
          ),
        );
      }
    }
  };

  const todoTasks = tasks.filter((task) => task.status === "todo");
  const inProgressTasks = tasks.filter((task) => task.status === "inprogress");
  const doneTasks = tasks.filter((task) => task.status === "done");
  const activeTask = activeId
    ? tasks.find((task) => task.id === activeId)
    : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Column
          title="To Do"
          status="todo"
          tasks={todoTasks}
          onDelete={onDelete}
          onEdit={onEdit}
          onMove={onMove}
        />
        <Column
          title="In Progress"
          status="inprogress"
          tasks={inProgressTasks}
          onDelete={onDelete}
          onEdit={onEdit}
          onMove={onMove}
        />
        <Column
          title="Done"
          status="done"
          tasks={doneTasks}
          onDelete={onDelete}
          onEdit={onEdit}
          onMove={onMove}
        />
      </div>
      <DragOverlay>
        {activeTask ? (
          <div className="bg-white rounded-lg shadow-2xl p-4 border-l-4 border-primary opacity-90 transform rotate-3">
            <p className="text-gray-800 font-medium">{activeTask.text}</p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default Board;
