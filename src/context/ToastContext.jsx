import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 4000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </ToastContext.Provider>
    );
};

function ToastContainer({ toasts, removeToast }) {
    if (toasts.length === 0) return null;
    return (
        <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            pointerEvents: 'none'
        }}>
            {toasts.map(toast => (
                <Toast key={toast.id} toast={toast} onRemove={removeToast} />
            ))}
        </div>
    );
}

const typeConfig = {
    success: { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.4)', color: '#10b981', icon: '✓' },
    error:   { bg: 'rgba(255, 51, 102, 0.15)',  border: 'rgba(255, 51, 102, 0.4)',  color: '#ff3366', icon: '✕' },
    info:    { bg: 'rgba(59, 130, 246, 0.15)',  border: 'rgba(59, 130, 246, 0.4)',  color: '#3b82f6', icon: 'ℹ' },
};

function Toast({ toast, onRemove }) {
    const cfg = typeConfig[toast.type] || typeConfig.info;
    return (
        <div
            onClick={() => onRemove(toast.id)}
            style={{
                pointerEvents: 'all',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem 1.25rem',
                borderRadius: '12px',
                background: cfg.bg,
                border: `1px solid ${cfg.border}`,
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                cursor: 'pointer',
                animation: 'toastSlideIn 0.3s cubic-bezier(0.4,0,0.2,1)',
                minWidth: '260px',
                maxWidth: '360px',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                fontWeight: '500'
            }}
        >
            <span style={{ color: cfg.color, fontSize: '1.1rem', fontWeight: '700', flexShrink: 0 }}>{cfg.icon}</span>
            <span>{toast.message}</span>
        </div>
    );
}

export const useToast = () => {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used within ToastProvider');
    return ctx;
};
