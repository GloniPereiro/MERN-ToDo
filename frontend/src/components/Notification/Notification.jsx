import React, { useEffect } from 'react';

const Notification = ({ message, type = 'success', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000); // Znika po 3 sekundach

        return () => clearTimeout(timer);
    }, [onClose]);

    if (!message) return null;

    return (
        <div className={`notification ${type}`}>
            <span className="icon">{type === 'success' ? '✓' : '!'}</span>
            <span className="message">{message}</span>
        </div>
    );
};

export default Notification;
