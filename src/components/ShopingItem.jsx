import { useState } from 'react';
import { Check, Trash2, Edit2, X } from 'lucide-react';

export default function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditText(task.text);
  };

  if (isEditing) {
    return (
      <div className="todo-item">
        <form onSubmit={handleSubmit} style={{ display: 'flex', width: '100%', gap: '0.5rem', alignItems: 'center' }}>
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />
          <button type="submit" className="action-btn text-success" aria-label="Save">
            <Check size={18} />
          </button>
          <button type="button" className="action-btn" onClick={handleCancel} aria-label="Cancel">
            <X size={18} />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="checkbox-container" onClick={() => onToggle(task.id)}>
        {task.completed && <Check size={16} />}
      </div>
      <span className="todo-text">{task.text}</span>
      <div className="todo-actions">
        <button className="action-btn" onClick={() => setIsEditing(true)} aria-label="Edit">
          <Edit2 size={18} />
        </button>
        <button className="action-btn delete" onClick={() => onDelete(task.id)} aria-label="Delete">
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
