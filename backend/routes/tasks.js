// routes/tasks.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

// @route GET api/tasks
// @desc Get all user tasks
// @access Private
router.get('/', auth, async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route POST api/tasks
// @desc Create a new task
// @access Private
router.post('/', auth, async (req, res) => {
    const { text, dueDate } = req.body;
    try {
        const newTask = new Task({
            text,
            dueDate,
            user: req.user.id,
        });
        const task = await newTask.save();
        res.json(task);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route PUT api/tasks/:id
// @desc Update task status
// @access Private
router.put('/:id', auth, async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if (!task || task.user.toString() !== req.user.id) return res.status(404).json({ msg: 'Task not found or user not authorized' });

        // Toggle completion status
        task.isCompleted = !task.isCompleted;
        await task.save();
        res.json(task);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route DELETE api/tasks/:id
// @desc Delete a task
// @access Private
router.delete('/:id', auth, async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if (!task || task.user.toString() !== req.user.id) return res.status(404).json({ msg: 'Task not found or user not authorized' });

        await Task.deleteOne({ _id: req.params.id });
        res.json({ msg: 'Task removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
