import React, { useEffect, useCallback } from 'react';

const Notification = ({ message, type = 'success', onClose }) => {
    const handleClose = useCallback(() => {
        onClose?.();
    }, [onClose]);

    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(handleClose, 3500);
        return () => clearTimeout(timer);
    }, [message, handleClose]);

    if (!message) return null;

    return (
        <div className="notification-container">
            <div className={`notification ${type}`} role="alert">
                <span className="icon" aria-hidden>{type === 'success' ? '✓' : '!'}</span>
                <span className="message">{message}</span>
            </div>
        </div>
    );
};

export default Notification;
