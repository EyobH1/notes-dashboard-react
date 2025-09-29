const noteInput = document.getElementById('noteInput');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');
let notes = [];

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
  
  loadNotesFromStorage();
    addNoteBtn.addEventListener('click', addNewNote);
    noteInput.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key === 'Enter') {
            addNewNote();
        }
    });
}
function loadNotesFromStorage() {
    const savedNotes = localStorage.getItem('takeNotesApp');
    
    if (savedNotes) {
        notes = JSON.parse(savedNotes);
        displayNotes();
    }
}
function saveNotesToStorage() {
    localStorage.setItem('takeNotesApp', JSON.stringify(notes));
}
function addNewNote() {
    const noteText = noteInput.value.trim();
    if (noteText === '') {
        alert('Please write something in your note!');
        return;
    }
    const newNote = {
        id: Date.now(),
        content: noteText,
        createdAt: new Date().toLocaleString()
    };
    notes.push(newNote);
    
    saveNotesToStorage();
    
    displayNotes();
    
    noteInput.value = '';
    noteInput.focus();
}
function displayNotes() {
    notesContainer.innerHTML = '';
    if (notes.length === 0) {
        notesContainer.innerHTML = `
            <div class="no-notes-message">
                <p>No notes yet. Add your first note above!</p>
            </div>
        `;
        return;
    }
    
    notes.forEach(note => {
        const noteElement = createNoteElement(note);
        notesContainer.appendChild(noteElement);
    });
}

function createNoteElement(note) {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'note-card';
    noteDiv.setAttribute('data-id', note.id);
    
    noteDiv.innerHTML = `
        <div class="note-content">${escapeHtml(note.content)}</div>
        <div class="note-meta">Created: ${note.createdAt}</div>
        <div class="note-actions">
            <button class="edit-btn" onclick="editNote(${note.id})">Edit</button>
            <button class="delete-btn" onclick="deleteNote(${note.id})">Delete</button>
        </div>
    `;
    
    return noteDiv;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function editNote(noteId) {
    const noteIndex = notes.findIndex(note => note.id === noteId);
    
    if (noteIndex === -1) return;
    
    const note = notes[noteIndex];
    
    const newContent = prompt('Edit your note:', note.content);
    
    if (newContent === null || newContent.trim() === '') return;
    
    notes[noteIndex].content = newContent.trim();
    notes[noteIndex].createdAt = new Date().toLocaleString();
    
    saveNotesToStorage();
    displayNotes();
}
function deleteNote(noteId) {
    if (!confirm('Are you sure you want to delete this note?')) {
        return;
    }
    
    notes = notes.filter(note => note.id !== noteId);
    
    saveNotesToStorage();
    displayNotes();
}