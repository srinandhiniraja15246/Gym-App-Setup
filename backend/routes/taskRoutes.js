
const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

// POST API - Add a new task
router.post("/add", async (req, res) => {
    try {
        const { taskName } = req.body;

        if (!taskName || !taskName.trim()) {
            return res.status(400).json({
                message: "Task name is required"
            });
        }

        const newTask = new Task({
            taskName: taskName
        });

        await newTask.save();

        res.status(201).json({
            message: "Task added successfully",
            task: newTask
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add task",
            error: error.message
        });
    }
});

// GET API - Get all tasks
router.get("/all", async (req, res) => {
    try {
        const tasks = await Task.find().sort({
            createdAt: -1
        });

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tasks",
            error: error.message
        });
    }
});

module.exports = router;
