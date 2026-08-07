"use client";

import { FormEvent, useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [task, setTask] = useState("");

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  function addTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (task.trim() === "") return;

    const newTask: Task = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTask("");
  }

  // Complete / uncomplete task
  function toggleTask(id: number) {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  // Delete task
  function deleteTask(id: number) {
    setTasks((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  const completed = tasks.filter(
    (item) => item.completed
  ).length;

  const pending = tasks.length - completed;

  return (
    <main className="container">
      <div className="tracker">

        <h1>Task Tracker</h1>

        <p className="subtitle">
          Manage your daily tasks easily
        </p>

        {/* Add Task */}
        <form onSubmit={addTask} className="taskForm">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button type="submit">
            Add Task
          </button>
        </form>

        {/* Statistics */}
        <div className="stats">

          <div>
            <strong>{tasks.length}</strong>
            <span>Total</span>
          </div>

          <div>
            <strong>{pending}</strong>
            <span>Pending</span>
          </div>

          <div>
            <strong>{completed}</strong>
            <span>Completed</span>
          </div>

        </div>

        {/* Task List */}
        <div className="taskList">

          {tasks.length === 0 ? (
            <p className="empty">
              No tasks yet. Add your first task!
            </p>
          ) : (
            tasks.map((item) => (
              <div className="taskItem" key={item.id}>

                <div className="taskLeft">

                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() =>
                      toggleTask(item.id)
                    }
                  />

                  <span
                    className={
                      item.completed
                        ? "completed"
                        : ""
                    }
                  >
                    {item.title}
                  </span>

                </div>

                <button
                  type="button"
                  className="deleteButton"
                  onClick={() =>
                    deleteTask(item.id)
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </div>

      </div>
    </main>
  );
}