
import React, { useState, useMemo } from "react";
import "./../styles/App.css";

// Generate initial 50 tasks
const generateTasks = () => {
  return Array.from({ length: 50 }, (_, index) => ({
    id: index + 1,
    title: `Todo ${index + 1}`,
    completed: index % 2 === 0,
  }));
};

function App() {
  const [tasks] = useState(generateTasks);
  const [activeTab, setActiveTab] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  // Filter tasks using useMemo
  const filteredTasks = useMemo(() => {
    console.log("Filtering tasks...");

    if (activeTab === "Active") {
      return tasks.filter((task) => !task.completed);
    }

    if (activeTab === "Completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, activeTab]);

  return (
    <div className={darkMode ? "app dark" : "app light"}>

      <h1>My Todo App</h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="filters">
        <button onClick={() => setActiveTab("All")}>
          All
        </button>

        <button onClick={() => setActiveTab("Active")}>
          Active
        </button>

        <button onClick={() => setActiveTab("Completed")}>
          Completed
        </button>
      </div>

      <hr />

      <h3>Note: List is artificially slowed down!</h3>

      <TaskList tasks={filteredTasks} />

    </div>
  );
}

// Task List Component
function TaskList({ tasks }) {

  // Artificial slowdown
  const start = performance.now();

  while (performance.now() - start < 200) {
    // Intentionally blocking for demonstration
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li
          key={task.id}
          className={task.completed ? "completed" : ""}
        >
          {task.title}
        </li>
      ))}
    </ul>
  );
}

export default App;
