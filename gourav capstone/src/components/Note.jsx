import React from 'react';

export default function Note({ note, onDelete, onTogglePin }) {
  const formattedDate = new Date(note.createdAt).toLocaleDateString();

  return (
    <div className={`note-card ${note.isPinned ? 'pinned' : ''}`}>
      <div className="note-header">
        <h3 className="note-title">{note.title || 'Untitled'}</h3>
        <button
          onClick={() => onTogglePin(note.id)}
          className="icon-btn"
          title={note.isPinned ? "Unpin" : "Pin"}
        >
          {note.isPinned ? '📌' : '📍'}
        </button>
      </div>
      
      <p className="note-desc">{note.description}</p>

      <div className="note-footer">
        <span>{formattedDate}</span>
        <button
          onClick={() => onDelete(note.id)}
          className="icon-btn"
          title="Delete"
        >
          ❌
        </button>
      </div>
    </div>
  );
}
