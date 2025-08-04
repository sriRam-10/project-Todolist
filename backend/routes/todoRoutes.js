const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const TodoList = require('../models/TodoList');

const router = express.Router();

// @desc Get all todos for logged-in user
// @route GET /api/todos
router.get('/', protect, async (req, res) => {
    const todos = await TodoList.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(todos);
});

// @desc Create new todo list
// @route POST /api/todos
router.post('/', protect, async (req, res) => {
    const { title, items } = req.body;

    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    // Ensure items have completed = false by default
    const todoList = new TodoList({
        user: req.user.id,
        title,
        items: items.map(item => ({ text: item.text, completed: item.completed || false })),
        createdAt: new Date()
    });

    const savedTodo = await todoList.save();
    res.status(201).json(savedTodo);
});

// @desc Update a todo list
// @route PUT /api/todos/:id
router.put('/:id', protect, async (req, res) => {
    const todo = await TodoList.findById(req.params.id);

    if (!todo) {
        return res.status(404).json({ message: 'Todo list not found' });
    }

    if (todo.user.toString() !== req.user.id) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedTodo = await TodoList.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true }
    );

    res.json(updatedTodo);
});

// @desc Delete a todo list
// @route DELETE /api/todos/:id
router.delete('/:id', protect, async (req, res) => {
    const todo = await TodoList.findById(req.params.id);

    if (!todo) {
        return res.status(404).json({ message: 'Todo list not found' });
    }

    if (todo.user.toString() !== req.user.id) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    await todo.deleteOne();
    res.json({ message: 'Todo list removed' });
});

// ✅ @desc Toggle a todo item completion
// @route PUT /api/todos/:todoId/item/:itemIndex/toggle
router.put('/:todoId/item/:itemIndex/toggle', protect, async (req, res) => {
    const { todoId, itemIndex } = req.params;
    const todo = await TodoList.findOne({ _id: todoId, user: req.user.id });

    if (!todo) {
        return res.status(404).json({ message: 'Todo list not found' });
    }

    if (!todo.items[itemIndex]) {
        return res.status(400).json({ message: 'Item not found' });
    }

    // Toggle completed status
    todo.items[itemIndex].completed = !todo.items[itemIndex].completed;
    await todo.save();

    res.json(todo);
});

module.exports = router;
