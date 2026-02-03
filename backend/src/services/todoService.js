const Todo = require('../models/Todo');

const getAllTodos = async () => {
    return await Todo.find().sort({ createdAt: -1 });
};

const createTodo = async (todoData) => {
    const todo = new Todo(todoData);
    return await todo.save();
};

const deleteTodoById = async (id) => {
    return await Todo.findByIdAndDelete(id);
};

const updateTodoStatus = async (id, completed) => {
    return await Todo.findByIdAndUpdate(id, { completed }, { new: true });
};

module.exports = {
    getAllTodos,
    createTodo,
    deleteTodoById,
    updateTodoStatus
};
