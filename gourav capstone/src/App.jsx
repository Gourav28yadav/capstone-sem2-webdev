import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [notes, setNotes] = useLocalStorage('notes', []);
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const handleAddNote = (newNote) => {
    setNotes([newNote, ...notes]);
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const handleTogglePin = (id) => {
    setNotes(
      notes.map(note => 
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      )
    );
  };

  const filteredNotes = notes.filter(note => {
    const query = searchQuery.toLowerCase();
    return (
      (note.title && note.title.toLowerCase().includes(query)) ||
      (note.description && note.description.toLowerCase().includes(query))
    );
  });

  return (
    <div className="app-container">
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />
      
      <main>
        <NoteForm onAddNote={handleAddNote} />
        
        {searchQuery && filteredNotes.length === 0 ? (
          <div>
            <p>No notes found matching "{searchQuery}"</p>
          </div>
        ) : (
          <NoteList 
            notes={filteredNotes} 
            onDelete={handleDeleteNote} 
            onTogglePin={handleTogglePin} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
