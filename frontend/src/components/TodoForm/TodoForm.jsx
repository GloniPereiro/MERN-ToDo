import React, { useState } from 'react';

const TodoForm = ({ onTodoAdded, onValidationError }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !description) {
            return onValidationError('Uzupełnij wszystkie pola!');
        }

        onTodoAdded({ title, description });
        setTitle('');
        setDescription('');
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Tytuł zadania (np. Pójść na siłownię)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                placeholder="Opis zadania..."
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit">Dodaj zadanie +</button>
        </form>
    );
};

export default TodoForm;
