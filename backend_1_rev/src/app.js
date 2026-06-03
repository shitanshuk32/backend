// This is the file where the server is created and routes are written.

const express = require("express");

const app = express();

//Middleware
app.use(express.json());

const notes = [];

/*
Format of the data 

const note = [
{
  title : "",
  description : ""
},{},{}
]
*/

//Routes

/* POST - /note , Create a note */

app.post("/notes", (req, res) => {
  const { title, description } = req.body;
  newNote = {
    title,
    description,
  };
  notes.push(newNote);
  return res.status(201).json({
    message: "Note created successfully!",
  });
});

/* GET - /note , Get all notes */

app.get("/notes", (req, res) => {
  res.status(200).json({
    message: "Notes fetched successfully!",
    notes,
  });
});

/* Delete - /note/:id , Delete a note */

app.delete("/notes/:id", (req, res) => {
  const index = parseInt(req.params.id);

  if (index == -1)
    return res.status(404).json({
      messgae: "Note not found",
    });

  notes.splice(index, 1);

  return res.status(200).json({
    message: "Note deleted.",
    notes,
  });
});

/* PATCH - /note , Update a note */

app.patch("/notes/:id", (req, res) => {
  const index = parseInt(req.params.id);
  const { title, description } = req.body;
  if (index == -1) {
    return res.status(404).json({
      message: "Note not found!",
    });
  }
  notes[index].title = title;
  notes[index].description = description;

  return res.status(200).json({
    message: "Note updated",
    notes,
  });
});

module.exports = app;
