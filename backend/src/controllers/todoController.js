const todoService = require('../services/todoService');

const getTodos = async (req, res) => {
    try {
        const todos = await todoService.getAllTodos();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ message: 'Błąd podczas pobierania zadań', error: err.message });
    }
};

const addTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        const savedTodo = await todoService.createTodo({ title, description });
        res.status(201).json(savedTodo);
    } catch (err) {
        res.status(400).json({ message: 'Błąd podczas dodawania zadania', error: err.message });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTodo = await todoService.deleteTodoById(id);
        if (!deletedTodo) {
            return res.status(404).json({ message: 'Nie znaleziono zadania o podanym ID' });
        }
        res.json({ message: 'Zadanie zostało usunięte', deletedTodo });
    } catch (err) {
        res.status(500).json({ message: 'Błąd podczas usuwania zadania', error: err.message });
    }
};

const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { completed } = req.body;
        console.log('Backend: Próba aktualizacji zadania:', { id, completed });
        const updatedTodo = await todoService.updateTodoStatus(id, completed);
        if (!updatedTodo) {
            console.log('Backend: Nie znaleziono zadania o ID:', id);
            return res.status(404).json({ message: 'Nie znaleziono zadania o podanym ID' });
        }
        res.json(updatedTodo);
    } catch (err) {
        console.error('Backend: Błąd aktualizacji:', err.message);
        res.status(500).json({ message: 'Błąd podczas aktualizacji zadania', error: err.message });
    }
};

module.exports = {
    getTodos,
    addTodo,
    deleteTodo,
    updateTodo
};
