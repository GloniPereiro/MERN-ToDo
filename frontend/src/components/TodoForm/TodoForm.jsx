import React, { useState } from 'react';

const TodoForm = ({ onTodoAdded, onValidationError }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedTitle = title?.trim();
        if (!trimmedTitle) {
            return onValidationError('Tytuł jest wymagany!');
        }

        onTodoAdded({ title: trimmedTitle, description: description?.trim() || '' });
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
                placeholder="Opis zadania (opcjonalnie)"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit">Dodaj zadanie +</button>
        </form>
    );
};

export default TodoForm;
