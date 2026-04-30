import React from 'react';
import Note from './Note';

export default function NoteList({ notes, onDelete, onTogglePin }) {
  if (notes.length === 0) {
    return (
      <div style={{ textAlign: 'center', color: '#888', marginTop: '50px' }}>
        <h2 style={{ fontSize: '40px', margin: '0' }}>📭</h2>
        <p>No notes here!</p>
      </div>
    );
  }

  const pinnedNotes = notes.filter(note => note.isPinned);
  const otherNotes = notes.filter(note => !note.isPinned);

  return (
    <div>
      {pinnedNotes.length > 0 && (
        <div className="pinned-section">
          <h2 className="section-title">Pinned Notes</h2>
          <div className="notes-grid">
            {pinnedNotes.map((note) => (
              <Note 
                key={note.id} 
                note={note} 
                onDelete={onDelete} 
                onTogglePin={onTogglePin} 
              />
            ))}
          </div>
        </div>
      )}

      {otherNotes.length > 0 && (
        <div className="other-section" style={{ marginTop: pinnedNotes.length > 0 ? '30px' : '0' }}>
          {pinnedNotes.length > 0 && (
            <h2 className="section-title">Other Notes</h2>
          )}
          <div className="notes-grid">
            {otherNotes.map((note) => (
              <Note 
                key={note.id} 
                note={note} 
                onDelete={onDelete} 
                onTogglePin={onTogglePin} 
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
