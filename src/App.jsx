// import { useEffect, useState } from 'react';
// import api from './api';
// import './App.css'
// import { FaTrash, FaEdit, FaPlus } from 'react-icons/fa';
// import {  DragDropContext,  Droppable,  Draggable } from 'react-beautiful-dnd';

// function App() {
//   const [editNote, setEditNote] = useState(null);
//   const [notes, setNotes] = useState([]);
//   const [input, setInput] = useState('');
//   const [darkMode, setDarkMode] = useState(true);

//   useEffect(() => {
//     api.get('/')
//     .then((res) => setNotes(res.data)
    
//   )
//   .catch((err) => console.error(err));
// }, []);

// useEffect(() => {
//   const handleKeyDown = (e) => {
//     if (e.key === 'Escape' && editNote) {
//       setEditNote(null);
//       setInput('');
//     }
//   };
//   window.addEventListener('keydown', handleKeyDown);
//   return () => {
//     window.removeEventListener('keydown', handleKeyDown);
//   };
// }, [editNote]);


// useEffect(() => {
//   document.body.className = darkMode ? 'dark' : 'light';
// }, [darkMode]);
// const handleDragEnd = (result) => {
//   if (!result.destination) return;

//   const reorderedNotes = Array.from(notes);
//   const [movedItem] = reorderedNotes.splice(result.source.index, 1);
//   reorderedNotes.splice(result.destination.index, 0, movedItem);

//   setNotes(reorderedNotes);
// };


// const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!input.trim()) return;

//     if (editNote) {
//       api.put(`/notesUpdate/${editNote.id}`, { note: input })
//         .then((res) => {
//           setNotes(notes.map((n) => (n._id === editNote.id ? res.data : n)));
//           setEditNote(null);
//           setInput('');
//         })
//         .catch((err) => console.error('خطأ في التعديل', err));
//     } else {
//     // console.log(input)
//       api.post('/notesAdd', { note: input })
//         .then((res) => {
//           setNotes([res.data, ...notes]);
//           setInput('');
//         })
//         .catch((err) => console.error('خطأ في الإضافة', err));
//     }
//   };




//   const deleteNote = (id) => {
//     api.delete(`/notesDelete/${id}`)
//       .then(() => setNotes(notes.filter((note) => note._id !== id)))
//       .catch((err) => console.error('خطأ في الحذف', err));
//   };

//   const edit = (note) => {
//     const content = note.text || note.content || '';
//     setEditNote({ id: note._id, text: content });
//     setInput(content);
//   };


//   return (
//     <div className='App'>
//       <button
//   className="toggle-btn"
//   onClick={() => setDarkMode(!darkMode)}
//   title="تبديل الوضع"
// >
//   {darkMode ? '☀️' : '🌙'}
// </button>

//       <h1 className='hed'>📝 قائمة الملاحظات</h1>


//       {editNote && (
//         <div className="editing-hint">🛠️ أنت الآن تقوم بتعديل ملاحظة</div>
//       )}


//       <form className="note-form" onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="أدخل ملاحظة..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//         />
//         <button type="submit" title={editNote ? 'تعديل' : 'إضافة'} >
//           <FaPlus />
//         </button>
//       </form>
//       {editNote && (
//         <button
//           type="button"
//           className="cancel-btn"
//           onClick={() => {
//             setEditNote(null);
//             setInput('');
//           }}
//         >
//           إلغاء التعديل
//         </button>
//       )}
// <DragDropContext onDragEnd={handleDragEnd}>
//   <Droppable droppableId="notes">
//     {(provided) => (
//       <ul
//         className="note-list"
//         {...provided.droppableProps}
//         ref={provided.innerRef}
//       >
//         {notes.map((note, index) => {
//           if (editNote && note._id === editNote.id) {
//             return null;
//           }

//           return (
//             <Draggable key={note._id} draggableId={note._id} index={index}>
//               {(provided) => (
//                 <li
//                   className="note-item"
//                   ref={provided.innerRef}
//                   {...provided.draggableProps}
//                   {...provided.dragHandleProps}
//                 >
//                   <span>{note.text || note.content}</span>
//                   <div className="note-buttons">
//                     <button className='updabutten' onClick={() => edit(note)} title="تعديل">
//                       <FaEdit />
//                     </button>
//                     <button className='deletbutten' onClick={() => deleteNote(note._id)} title="حذف">
//                       <FaTrash />
//                     </button>
//                   </div>
//                 </li>
//               )}
//             </Draggable>
//           );
//         })}
//         {provided.placeholder}
//       </ul>
//     )}
//   </Droppable>
// </DragDropContext>


//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from 'react';
import api from './api';
import './App.css';
import { FaTrash, FaEdit, FaPlus } from 'react-icons/fa';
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

  const edit = (note) => {
    const content = note.text || note.content || '';
    setEditNote({ id: note._id, text: content });
    setInput(content);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedNotes = Array.from(notes);
    const [movedItem] = reorderedNotes.splice(result.source.index, 1);
    reorderedNotes.splice(result.destination.index, 0, movedItem);

    setNotes(reorderedNotes);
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

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="notes">
          {(provided) => (
            <ul
              className="note-list"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {notes.map((note, index) => {
                // if (editNote && note._id === editNote.id) {
                //   return null;
                // }

                return (
                  <Draggable key={note._id} draggableId={note._id} index={index}>
                    {(provided) => (
                      <li
                        className="note-item"
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <span>{note.text || note.content}</span>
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
                        </div>
                      </li>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default App;
