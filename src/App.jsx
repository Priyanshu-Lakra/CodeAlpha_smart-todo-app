import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Low");
  const [category, setCategory] = useState("Study");

  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  const [filter, setFilter] = useState("All");

  const [editId, setEditId] = useState(null);

  useEffect(() => {

    const savedTasks = JSON.parse(
      localStorage.getItem("tasks")
    );

    if (savedTasks) {
      setTasks(savedTasks);
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  const addTask = () => {

    if (task.trim() === "") return;

    if (editId) {

      setTasks(
        tasks.map((t) =>
          t.id === editId
            ? {
                ...t,
                text: task,
                priority,
                deadline,
                category,
              }
            : t
        )
      );

      setEditId(null);

    } else {

      const newTask = {
        id: Date.now(),
        text: task,
        completed: false,
        priority,
        deadline,
        category,
      };

      setTasks([...tasks, newTask]);

    }

    setTask("");
    setDeadline("");
    setPriority("Low");
    setCategory("Study");

  };

  const deleteTask = (id) => {

    setTasks(
      tasks.filter((task) => task.id !== id)
    );

  };

  const toggleComplete = (id) => {

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );

  };

  const editTask = (task) => {

    setTask(task.text);

    setPriority(task.priority);

    setDeadline(task.deadline);

    setCategory(task.category);

    setEditId(task.id);

  };

  const getDeadlineWarning = (deadline) => {

    if (!deadline) return "";

    const today = new Date();

    const dueDate = new Date(deadline);

    const difference =
      dueDate - today;

    const daysLeft = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) {
      return "❌ Overdue";
    }

    if (daysLeft === 0) {
      return "⚠ Due Today";
    }

    if (daysLeft === 1) {
      return "⚠ Due Tomorrow";
    }

    if (daysLeft <= 3) {
      return `⏳ ${daysLeft} Days Left`;
    }

    return "✅ Safe";

  };

  const filteredTasks = tasks

    .filter((task) =>
      task.text
        .toLowerCase()
        .includes(search.toLowerCase())
    )

    .filter((task) => {

      if (filter === "Completed") {
        return task.completed;
      }

      if (filter === "Pending") {
        return !task.completed;
      }

      return true;

    });

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );

  return (

    <div className={darkMode ? "app dark" : "app"}>

      <div className="todo-container">

        <div className="header">

          <h1>✨ Smart Todo App</h1>

          <button
            className="theme-btn"
            onClick={() =>
              setDarkMode(!darkMode)
            }
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </div>

        <div className="stats">

          <div className="card">
            <h3>Total</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="card">
            <h3>Completed</h3>
            <p>{completedTasks}</p>
          </div>

          <div className="card">
            <h3>Pending</h3>
            <p>{pendingTasks}</p>
          </div>

        </div>

        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
          className="input"
        />

        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
          className="input"
        >

          <option>Low</option>
          <option>Medium</option>
          <option>High</option>

        </select>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="input"
        >

          <option>Study</option>
          <option>Work</option>
          <option>Personal</option>
          <option>Fitness</option>
          <option>Shopping</option>

        </select>

        <input
          type="date"
          value={deadline}
          onChange={(e) =>
            setDeadline(e.target.value)
          }
          className="input"
        />

        <button
          className="add-btn"
          onClick={addTask}
        >
          {editId
            ? "Update Task"
            : "Add Task"}
        </button>

        <input
          type="text"
          placeholder="🔍 Search task..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="input"
        />

        <div className="filter-buttons">

          <button
            onClick={() => setFilter("All")}
          >
            All
          </button>

          <button
            onClick={() =>
              setFilter("Completed")
            }
          >
            Completed
          </button>

          <button
            onClick={() =>
              setFilter("Pending")
            }
          >
            Pending
          </button>

        </div>

        <div className="progress-section">

          <div className="progress-text">

            <h3>
              {progress}% Completed
            </h3>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progress}%`,
              }}
            ></div>

          </div>

        </div>

        <div className="task-list">

          {filteredTasks.length === 0 ? (

            <div className="empty-state">

              <h2>
                🚀 No Tasks Yet
              </h2>

              <p>
                Add your first task and
                start being productive.
              </p>

            </div>

          ) : (

            filteredTasks.map((task) => (

              <div
                className={
                  task.completed
                    ? "task completed"
                    : "task"
                }
                key={task.id}
              >

                <div className="task-info">

                  <span>
                    {task.text}
                  </span>

                  <small>
                    📂 {task.category}
                  </small>

                  <small
                    className={`priority ${task.priority}`}
                  >
                    📌 {task.priority} Priority
                  </small>

                  <small>
                    📅{" "}
                    {task.deadline ||
                      "No Deadline"}
                  </small>

                  <small
                    className={
                      getDeadlineWarning(
                        task.deadline
                      ).includes("Overdue")
                        ? "danger"
                        : getDeadlineWarning(
                            task.deadline
                          ).includes("Due")
                        ? "warning-text"
                        : getDeadlineWarning(
                            task.deadline
                          ).includes("Left")
                        ? "info"
                        : "safe"
                    }
                  >
                    {getDeadlineWarning(
                      task.deadline
                    )}
                  </small>

                </div>

                <div className="task-actions">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editTask(task)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="done-btn"
                    onClick={() =>
                      toggleComplete(task.id)
                    }
                  >
                    {task.completed
                      ? "Undo"
                      : "Done"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteTask(task.id)
                    }
                  >
                    Delete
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

export default App;