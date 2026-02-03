import React, { useState, useRef } from 'react';
import useClickOutside from '../../hooks/useClickOutside';

const TodoItem = ({ todo, onDelete, onToggle }) => {
    const [showActions, setShowActions] = useState(false);
    const itemRef = useRef(null);

    useClickOutside(itemRef, () => setShowActions(false));

    return (
        <div
            ref={itemRef}
            className={`todo-card ${todo.completed ? 'completed' : ''}`}
            onClick={() => setShowActions(!showActions)}
        >
            <div className="todo-content">
                <h3>{todo.title}</h3>
                <p>{todo.description}</p>
            </div>

            {!showActions ? (
                <div className="todo-status">
                    {todo.completed ? '✓ Gotowe' : '○ W trakcie'}
                </div>
            ) : (
                <div className="todo-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                        className="action-btn toggle"
                        onClick={() => {
                            onToggle(todo._id, !todo.completed);
                            setShowActions(false);
                        }}
                    >
                        {todo.completed ? 'Wznów' : 'Zakończ'}
                    </button>
                    <button
                        className="action-btn delete"
                        onClick={() => {
                            onDelete(todo._id);
                            setShowActions(false);
                        }}
                    >
                        Usuń
                    </button>
                </div>
            )}
        </div>
    );
};

export default TodoItem;
