const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// Ścieżka: /api/todos
router.get('/', todoController.getTodos);
router.post('/', todoController.addTodo);
router.patch('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

module.exports = router;
