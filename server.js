const https = require('https');
const fs = require('fs');
const express = require('express');
const notes = []; //Create an array to store notes temporarily (since we’re not using a database yet).
// Create an Express app
const app = express();
app.use(express.json());  //This will allow your server to parse JSON data sent in requests.

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // Pass control to the next middleware/route
});

// Load SSL certificates
const sslOptions = {
  key: fs.readFileSync('key.pem'), // Private key
  cert: fs.readFileSync('cert.pem') // Certificate
};

// Add a basic route
app.get('/', (req, res) => {
  res.send('Welcome to Secure Notes API');
});

app.get('/notes', (req, res) => { // GET /notes: Fetch all notes.
  res.json(notes);
});

app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  const newNote = { id: Date.now(), title, content };
  notes.push(newNote);
  res.status(201).json(newNote);
});

app.delete('/notes/:id', (req, res) => { // this is DELETE /notes/:id: Delete a note by ID route 
  const noteId = parseInt(req.params.id); // here req.parms is used to access the id parameter from the URL and .id is the parameter I want from req.parms.
  const index = notes.findIndex(note => note.id === noteId); /* findIndex method to locate the index of the note with the matching ID in the notes array
  here an arrow function is used note is the parameter of that arrow function works in such a way like in ever iteration of this arrow function the current
  lement or the first element is being stored in note and note is a parameter of the arrow funtion and parameters are not decleared and note.id gets the id of 
  the current note and it matches it with noteid with is being given by the user to delete element by id . */

  if (index !== -1) {
    notes.splice(index, 1); // splice method is used to remove the element from the array at that index and 1 is written here because it indicates that only one element should be removed after the .
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Note not found' });
  }
});

app.put('/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id, 10); // this is the ID of the note to update and  10 is the indication that parseInt should use base 10 means convert it into decimal number system
  if (!Number.isInteger(noteId)) return res.status(400).json({ message: 'Invalid id' });

  const note = notes.find(n => n.id === noteId); // this function finds the note with the given ID and if not found returns error message 
  if (!note) return res.status(404).json({ message: 'Note not found' });

  // Only update fields that the client included (allow empty strings)
  if (Object.prototype.hasOwnProperty.call(req.body, 'title')) {
    note.title = String(req.body.title); // optionally sanitize/trim
  }
  if (Object.prototype.hasOwnProperty.call(req.body, 'content')) {
    note.content = String(req.body.content);
  }

  res.json(note);
});

// Search notes by title or content
app.get('/notes/search', (req, res) => {
  const { query } = req.query; // Get the search query from the URL
  if (!query) {
    return res.status(400).json({ message: 'Query parameter is required' }); // If no query provided, return an error 
  }

  // Filter notes where title or content includes the query string 
  const filteredNotes = notes.filter(note => // here note contains the current array object and arrow function is used to iterate through each and every object of the array .
    note.title.toLowerCase().includes(query.toLowerCase()) || // here note.title contains the title of the current note and  .lowercase converts it into lowercase for case-insensitive comparison  and .includes the check condition which checks if the title contains the query string.
    note.content.toLowerCase().includes(query.toLowerCase()) // same logic applies to content , title and content are two key values of array data stored in objects.
  );

  res.json(filteredNotes);
});

``

// Create an HTTPS server
https.createServer(sslOptions, app).listen(3000, () => { // Create an HTTPS server using the SSL options and the Express app
  console.log('HTTPS server running on https://localhost:3000');
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});