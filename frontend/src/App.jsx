
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
    const [taskName, setTaskName] = useState("");
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("All");
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    // GET API - Fetch all tasks
    const fetchTasks = async () => {
        try {
            const response = await axios.get(`${API}/all`);
            setTasks(response.data);
        } catch (error) {
            setMessage("Failed to fetch tasks");
            setMessageType("error");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // POST API - Add new task
    const addTask = async (e) => {
        e.preventDefault();

        if (!taskName.trim()) {
            setMessage("Please enter a task");
            setMessageType("error");
            return;
        }

        try {
            await axios.post(`${API}/add`, {
                taskName: taskName
            });

            setTaskName("");
            setMessage("Task added successfully!");
            setMessageType("success");

            fetchTasks();

        } catch (error) {
            setMessage("Failed to add task");
            setMessageType("error");
        }
    };

    // Filter tasks
    const filteredTasks = tasks.filter((task) => {
        if (filter === "Completed") {
            return task.completed === true;
        }

        if (filter === "Not Completed") {
            return task.completed === false;
        }

        return true;
    });

    return (
        <div className="container">
            <div className="task-card">

                <h1>Gym Task Manager</h1>
                <p className="subtitle">
                    Manage your daily gym activities
                </p>

                {/* Add Task */}
                <form onSubmit={addTask} className="task-form">
                    <input
                        type="text"
                        placeholder="Enter your gym task..."
                        value={taskName}
                        onChange={(e) => setTaskName(e.target.value)}
                    />

                    <button type="submit">ADD</button>
                </form>

                {/* Success / Failure Message */}
                {message && (
                    <p className={messageType}>
                        {message}
                    </p>
                )}

                {/* Filters */}
                <div className="filter-buttons">
                    {["All", "Completed", "Not Completed"].map((item) => (
                        <button
                            key={item}
                            className={filter === item ? "active" : ""}
                            onClick={() => setFilter(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Task List */}
                <div className="task-list">
                    {filteredTasks.length === 0 ? (
                        <p className="empty">
                            No tasks found
                        </p>
                    ) : (
                        filteredTasks.map((task) => (
                            <div className="task-item" key={task._id}>
                                <span>{task.taskName}</span>

                                <span className={
                                    task.completed ? "completed" : "pending"
                                }>
                                    {task.completed
                                        ? "Completed"
                                        : "Pending"}
                                </span>
                            </div>
                        ))
                    )}
                </div>

                <p className="task-count">
                    Total Tasks: {tasks.length}
                </p>

            </div>
        </div>
    );
}

export default App;
