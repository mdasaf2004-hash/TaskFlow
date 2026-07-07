const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Board = require('../models/Board');
const Task = require('../models/Task');



router.post('/', auth, async (req, res) => {
    try {
        const newBoard = new Board({
            title: req.body.title,
            userId: req.user.userId
        });
        const board = await newBoard.save();
        res.status(201).json(board);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});


router.get('/', auth, async (req, res) => {
    try {
        const boards = await Board.find({ userId: req.user.userId });
        res.json(boards);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});


router.delete('/:id', auth, async (req, res) => {
    try {
        const board = await Board.findById(req.params.id);
        if (!board || board.userId.toString() !== req.user.userId) {
            return res.status(404).json({ message: 'Board not found or unauthorized' });
        }
        await Board.findByIdAndDelete(req.params.id);
        
        await Task.deleteMany({ boardId: req.params.id });
        res.json({ message: 'Board and related tasks deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});


router.post('/:boardId/tasks', auth, async (req, res) => {
    try {
        const newTask = new Task({
            title: req.body.title,
            description: req.body.description,
            boardId: req.params.boardId
        });
        const task = await newTask.save();
        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

router.get('/:boardId/tasks', auth, async (req, res) => {
    try {
        const tasks = await Task.find({ boardId: req.params.boardId });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

router.put('/tasks/:taskId', auth, async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.taskId,
            { title, description, status },
            { new: true } 
        );
        res.json(updatedTask);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

router.delete('/tasks/:taskId', auth, async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.taskId);
        res.json({ message: 'Task removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;