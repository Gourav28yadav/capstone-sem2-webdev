import React from 'react';

export default function Header({ searchQuery, setSearchQuery, darkMode, setDarkMode }) {
  return (
    <header className="header">
      <div>
        <h1>📝 Notes Keeper</h1>
      </div>

      <div>
        <input
          type="text"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="dark-mode-btn"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
