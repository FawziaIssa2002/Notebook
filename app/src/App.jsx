import { useEffect, useState } from 'react';
import api from './api';
import './App.css';
import { FaTrash, FaCheckCircle, FaEdit, FaPlus, FaRegCheckCircle } from 'react-icons/fa';
// import { FaRegCheckCircle } from "react-icons/ci";
// import {
//   DragDropContext,
//   Droppable,
//   Draggable
// } from 'react-beautiful-dnd';
 import {
  DragDropContext,
   Droppable,
   Draggable
 } from 'react-beautiful-dnd';
function App() {
  const [editNote, setEditNote] = useState(null);
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  console.log(notes); 
  useEffect(() => {
    api.get('/')
      .then((res) => setNotes(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && editNote) {
        setEditNote(null);
        setInput('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editNote) {
      api.put(`/notesUpdate/${editNote.id}`, { note: input })
        .then((res) => {
          setNotes(notes.map((n) => (n._id === editNote.id ? res.data : n)));
          setEditNote(null);
          setInput('');
        })
        .catch((err) => console.error('خطأ في التعديل', err));
    } else {
      api.post('/notesAdd', { note: input })
        .then((res) => {
          setNotes([res.data, ...notes]);
          setInput('');
        })
        .catch((err) => console.error('خطأ في الإضافة', err));
    }
  };

  const deleteNote = (id) => {
    api.delete(`/notesDelete/${id}`)
      .then(() => setNotes(notes.filter((note) => note._id !== id)))
      .catch((err) => console.error('خطأ في الحذف', err));
  };
  const checkNote = (id) => {
  const note = notes.find(n => n._id === id);
  const checkNote = { ...note, check: !note.check };
  {console.log(checkNote)  }
  api.put(`/notecheck/${id}`, checkNote)
    .then((res) => {
      setNotes(notes.map((n) => (n._id === id ? res.data : n)));
    })
    .catch((err) => console.error('خطأ في التأشير', err));
};

  const edit = (note) => {
    const content = note.text || note.content || '';
    setEditNote({ id: note._id, text: content });
    setInput(content);
  };



  return (
    <div className="App">
      <button
        className="toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
        title="تبديل الوضع"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <h1 className="hed">📝 قائمة الملاحظات</h1>

      {editNote && (
        <div className="editing-hint">🛠️ أنت الآن تقوم بتعديل ملاحظة</div>
      )}

      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="أدخل ملاحظة..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" title={editNote ? 'تعديل' : 'إضافة'}>
          <FaPlus />
        </button>
      </form>

      {editNote && (
        <button
          type="button"
          className="cancel-btn"
          onClick={() => {
            setEditNote(null);
            setInput('');
          }}
        >
          إلغاء التعديل
        </button>
      )}
         
            <ul
              className="note-list"
            >
    {notes
    .filter(note => !editNote || note._id !== editNote.id)
    .map((note) => {
      return (
        <li
         key={note._id}
          className="note-item"
        >
          <span className={note.check ? 'check-note' : ''}>
            {note.text || note.content}
          </span>
          <div className="note-buttons">
            <button
              className="updabutten"
              onClick={() => edit(note)}
              title="تعديل"
            >
              <FaEdit />
            </button>
            <button
              className="deletbutten"
              onClick={() => deleteNote(note._id)}
              title="حذف"
            >
              <FaTrash />
            </button>
            <button
              className="checkbutten"
              onClick={() => checkNote(note._id)}
              title="تأشير كمكتملة"
            >
              {note.check ? <FaCheckCircle /> : <FaRegCheckCircle />}
            </button>
          </div>
        </li>

  );
})}
            </ul>
          )
    </div>
  );
}

export default App;
