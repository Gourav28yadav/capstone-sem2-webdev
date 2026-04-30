import React, { useState } from 'react';

export default function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !description.trim()) return;
    
    onAddNote({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
      isPinned: false
    });
    
    setTitle('');
    setDescription('');
  };

  return (
    <div className="note-form">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <textarea
          placeholder="Take a note..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        <button
          type="submit"
          className="add-btn"
          disabled={!title.trim() && !description.trim()}
        >
          ➕ Add Note
        </button>
      </form>
    </div>
  );
}
