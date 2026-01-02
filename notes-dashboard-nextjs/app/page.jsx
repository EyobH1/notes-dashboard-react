'use client'; // Important: This makes it a client component

import { useState, useEffect } from 'react';
import './globals.css';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('notes')) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // Add a new note
  const addNote = () => {
    if (newNote.trim()) {
      const newNoteObj = {
        id: Date.now(),
        text: newNote,
        completed: false,
        createdAt: new Date().toISOString()
      };
      setNotes([...notes, newNoteObj]);
      setNewNote('');
    }
  };

  // Delete a note
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Toggle note completion
  const toggleComplete = (id) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, completed: !note.completed } : note
    ));
  };

  // Filter notes based on selected filter
  const filteredNotes = notes.filter(note => {
    if (filter === 'active') return !note.completed;
    if (filter === 'completed') return note.completed;
    return true;
  });

  // Calculate stats
  const totalNotes = notes.length;
  const completedNotes = notes.filter(note => note.completed).length;
  const activeNotes = totalNotes - completedNotes;

  return (
    <div className="container">
      <h1>📝 React Notes Dashboard</h1>
      
      {/* Add Note Form */}
      <div className="note-form">
        <input
          type="text"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="What needs to be done?"
          onKeyPress={(e) => e.key === 'Enter' && addNote()}
        />
        <button onClick={addNote}>Add Note</button>
      </div>

      {/* Filter Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button 
          onClick={() => setFilter('all')}
          style={{
            padding: '10px 20px',
            background: filter === 'all' ? '#667eea' : '#e0e0e0',
            color: filter === 'all' ? 'white' : '#333',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          All ({totalNotes})
        </button>
        <button 
          onClick={() => setFilter('active')}
          style={{
            padding: '10px 20px',
            background: filter === 'active' ? '#667eea' : '#e0e0e0',
            color: filter === 'active' ? 'white' : '#333',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Active ({activeNotes})
        </button>
        <button 
          onClick={() => setFilter('completed')}
          style={{
            padding: '10px 20px',
            background: filter === 'completed' ? '#667eea' : '#e0e0e0',
            color: filter === 'completed' ? 'white' : '#333',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Completed ({completedNotes})
        </button>
      </div>

      {/* Notes List */}
      <div className="notes-list">
        {filteredNotes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            {filter === 'all' ? 'No notes yet. Add one above!' :
             filter === 'active' ? 'No active notes!' :
             'No completed notes!'}
          </div>
        ) : (
          filteredNotes.map(note => (
            <div key={note.id} className={`note-item ${note.completed ? 'completed' : ''}`}>
              <div 
                className="note-text"
                onClick={() => toggleComplete(note.id)}
              >
                {note.text}
                <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                  {new Date(note.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div className="note-actions">
                <button 
                  className="complete-btn"
                  onClick={() => toggleComplete(note.id)}
                >
                  {note.completed ? 'Undo' : 'Complete'}
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => deleteNote(note.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Stats */}
      <div className="stats">
        <div>Total: {totalNotes}</div>
        <div>Active: {activeNotes}</div>
        <div>Completed: {completedNotes}</div>
      </div>
    </div>
  );
}