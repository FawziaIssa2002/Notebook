import express from 'express';
import mongoose from 'mongoose';
// import userRouter from './routes/user.js'
// import user from './model/userSchema.mjs';

import bodyParser from 'body-parser';
import Note from './model/noteSchema.mjs';
const ObjectId = mongoose.Types.ObjectId;

const app = express();
const port = process.env.PORT || 3000;
// Enable cors at the server side. 
import cors from 'cors';
app.use(express.json());
0
// Enable cors at the server side. 
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));


const mongoURI = "mongodb+srv://admin:LlsalvlT0FDhvhdw@notebook.pmacxk5.mongodb.net/";

  mongoose.connect(mongoURI)
  .then(() => console.log('Connected to the database'))
  .catch(err => console.error('Database connection error:', err));

// استخدام body-parser لمعالجة البيانات
app.use(bodyParser.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.post('/notesAdd', async (req, res) => {
  const newNote = req.body.note;

  if (newNote) {
    try {
      const result = await Note.create({ content: newNote });
      res.status(201).json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'An error occurred while adding the note' });
    }
  } else {
    res.status(400).json({ error: 'Invalid data for note' });
  }
});



app.put('/notesUpdate/:id', async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Not a valid note id' });
    }

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { content: req.body.note },
      { new: true }
    );

    if (!updatedNote) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.status(200).json(updatedNote);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update the note' });
  }
});

app.put('/notecheck/:id', async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Not a valid note id' });
    }
    console.log(req.body.check)

    const checkNote = await Note.findByIdAndUpdate(
      req.params.id,
      { check: req.body.check },
      { new: true }
    );

    if (!checkNote) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.status(200).json(checkNote);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update the note' });
  }
});

app.delete('/notesDelete/:id', async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Not a valid note id' });
    }

    const result = await Note.findByIdAndDelete(req.params.id);
    
    if (!result) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.status(200).json({ message: 'Note deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not delete the note' });
  }
});


app.get('/', async (req, res) => {
  try {
    const notes = await Note.find();
    // console.log(notes);
    const contentArray = notes.map((note) => note.content);
    // console.log(contentArray);
    // res.json/(contentArray);
    res.json(notes);
    // console.log(notes);
  } catch (error) {
    res.status(500).json({ error: 'An error occurred while fetching notes.' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
