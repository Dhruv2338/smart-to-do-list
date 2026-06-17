import { useState } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  // Add OR Update Task
  const handleTask = () => {

    if(task.trim() === "" || date === "") return;

    // Update Task
    if(editId){

      const updatedTasks = tasks.map((t) =>
        t.id === editId
          ? { ...t, text: task, date: date }
          : t
      );

      setTasks(updatedTasks);

      setEditId(null);

    }else{

      // Add Task
      const newTask = {
        id: Date.now(),
        text: task,
        date: date,
        completed: false
      };

      setTasks([...tasks, newTask]);
    }

    setTask("");
    setDate("");
  };

  // Delete Task
  const deleteTask = (id) => {

    const filtered = tasks.filter(
      (t) => t.id !== id
    );

    setTasks(filtered);
  };

  // Complete Task
  const completeTask = (id) => {

    const updated = tasks.map((t) =>
      t.id === id
        ? { ...t, completed: !t.completed }
        : t
    );

    setTasks(updated);
  };

  // Edit Task
  const editTask = (task) => {

    setTask(task.text);
    setDate(task.date);

    setEditId(task.id);
  };

  // Day Name
  const getDayName = (dateString) => {

    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];

    const day = new Date(dateString).getDay();

    return days[day];
  };

  return (
    <div className="app">

      <div className="todo-container">

        <h1>✨ Smart Todo List</h1>

        {/* Input Box */}
        <div className="input-box">

          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={handleTask}>
            {editId ? "Update" : "Add"}
          </button>

        </div>

        {/* Tasks */}
        <div className="task-list">

          {tasks.map((t) => (

            <div className="task-card" key={t.id}>

              <div className="task-content">

                <h3
                  className={t.completed ? "completed" : ""}
                  onClick={() => completeTask(t.id)}
                >
                  {t.text}
                </h3>

                <p>
                  📅 {t.date}
                </p>

                <span>
                  🗓 {getDayName(t.date)}
                </span>

              </div>

              <div className="btn-group">

                <button
                  className="edit-btn"
                  onClick={() => editTask(t)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(t.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;