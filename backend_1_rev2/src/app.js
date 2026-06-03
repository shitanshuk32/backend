//This file is where we will create our server and write our api routes.
const express = require("express");
const noteModel = require("./models/note.modal");

const app = express();

//middleware
/*
- note :- When a client sends JSON data like 
{
  "name": "John",
  "age": 25
}, like this then this middleware acts like a translator and 
converts the raw JSON inot Javascript object and puts 
it inside "req.body". Without "express.json()" Express doesn't
know howe to read the JSON data and 
console.log(req.body); // undefined
- What's a middleware : Its a function that runs before your 
route handler.
- "For every incoming request, if it contains JSON data, convert
it into a JavaScript object and store it in req.body before it 
reaches my routes."
*/
app.use(express.json());

// const notes = [];

//routes

/* 
    notes = [
    {
        id: 1,
        title: "Note 1",
        content: "This is the first note"
    }, 
    {
        id: 2,
        title: "Note 2",
        content: "This is the second note"
    }
    ] 
*/

//POST /notes - Create a new note
app.post("/create_a_note", async (req, res) => {
  const { title, content } = req.body;
  const newNote = {
    title,
    content,
  };

  const note = await noteModel.create(newNote);
  return res.status(201).json({
    message: "Note created successfully!",
  });
});

//GET /notes - Get all notes
app.get("/get_all_notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Notes fetched successfully!",
    notes: notes,
  });
});

//DELETE /notes:id - Delete a node by id/index

app.delete("/delete_a_note/:id", async (req, res) => {
  const id = req.params.id;
  const note = await noteModel.findOneAndDelete({ _id: id });
  if (!note) {
    return res.status(404).json({
      message: "Note not found!",
    });
  }
  return res.status(200).json({
    message: "Note deleted successfully!",
  });
});

//PATCH /notes:id - Upadate a note by id/index
app.patch("/update_a_note/:id", async (req, res) => {
  const id = req.params.id;
  const { title, content } = req.body;
  const note = await noteModel.findOneAndUpdate(
    { _id: id },
    { title, content },
    { new: true },
  );
  if (!note) {
    return res.status(404).json({
      message: "Note not found!",
    });
  }
  return res.status(200).json({
    message: "Note updated successfully!",
    note,
  });
});

module.exports = app;
