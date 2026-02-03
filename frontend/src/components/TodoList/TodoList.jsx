import React from 'react';
import TodoItem from '../TodoItem/TodoItem';

const TodoList = ({ todos, loading, onDelete, onToggle }) => {
    if (loading) {
        return <p className="loading">Łączę się z Twoim API...</p>;
    }

    if (todos.length === 0) {
        return <p className="loading">Brak zadań w bazie danych. Dodaj coś!</p>;
    }

    return (
        <div className="todo-grid">
            {todos.map((todo) => (
                <TodoItem
                    key={todo._id}
                    todo={todo}
                    onDelete={onDelete}
                    onToggle={onToggle}
                />
            ))}
        </div>
    );
};

export default TodoList;
