import React from 'react';

export function WoodPanel({ title, onClose, children, width = '550px' }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="dockside-panel" 
        style={{ width, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="dockside-panel-header">
          <h2 className="text-cartoon" style={{ margin: 0, fontSize: '1.5rem' }}>{title}</h2>
          {onClose && (
            <button 
              className="dockside-btn dockside-btn-red" 
              style={{ padding: '4px 12px', fontSize: '1rem', minWidth: 'auto' }}
              onClick={onClose}
            >
              ✕
            </button>
          )}
        </div>
        <div>
          {children}
        </div>
      </div>
    </div>
  );
}

export function WoodButton({ children, onClick, color = 'yellow', disabled = false, style = {} }) {
  const colorClass = color === 'blue' ? 'dockside-btn-blue' : color === 'green' ? 'dockside-btn-green' : color === 'red' ? 'dockside-btn-red' : '';
  
  return (
    <button
      className={`dockside-btn ${colorClass} ${disabled ? 'dockside-btn-disabled' : ''} touch-bypass`}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  );
}
