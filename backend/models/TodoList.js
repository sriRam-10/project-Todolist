const mongoose = require('mongoose');

const todoItemSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false } // ✅ New field
});

const todoListSchema = new mongoose.Schema({
  title: { type: String, required: true },
  items: [todoItemSchema],
  createdAt: { type: Date, default: Date.now }, // ✅ Store date created
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

module.exports = mongoose.model('TodoList', todoListSchema);
