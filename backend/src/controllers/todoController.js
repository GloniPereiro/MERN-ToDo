const todoService = require('../services/todoService');
const { isValidObjectId } = require('mongoose');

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
        
        // Walidacja danych wejściowych
        if (!title || typeof title !== 'string' || title.trim().length === 0) {
            return res.status(400).json({ 
                message: 'Tytuł jest wymagany i musi być niepustym ciągiem znaków' 
            });
        }
        
        const savedTodo = await todoService.createTodo({ 
            title: title.trim(), 
            description: description ? description.trim() : '' 
        });
        res.status(201).json(savedTodo);
    } catch (err) {
        res.status(400).json({ message: 'Błąd podczas dodawania zadania', error: err.message });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Walidacja ID
        if (!id || !isValidObjectId(id)) {
            return res.status(400).json({ 
                message: 'Nieprawidłowe ID zadania' 
            });
        }
        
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
        
        // Walidacja ID
        if (!id || !isValidObjectId(id)) {
            return res.status(400).json({ 
                message: 'Nieprawidłowe ID zadania' 
            });
        }
        
        // Walidacja typu completed
        if (typeof completed !== 'boolean') {
            return res.status(400).json({ 
                message: 'Pole completed musi być typu boolean' 
            });
        }
        
        const updatedTodo = await todoService.updateTodoStatus(id, completed);
        if (!updatedTodo) {
            return res.status(404).json({ message: 'Nie znaleziono zadania o podanym ID' });
        }
        res.json(updatedTodo);
    } catch (err) {
        res.status(500).json({ message: 'Błąd podczas aktualizacji zadania', error: err.message });
    }
};

module.exports = {
    getTodos,
    addTodo,
    deleteTodo,
    updateTodo
};