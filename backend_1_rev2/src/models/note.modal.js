const mongoose = require("mongoose");

//Create a schema so as to how the dat will look lime in the database.
const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
});

//Create a modal to create a new collection in the database.
const noteModel = mongoose.model("todo", noteSchema);

module.exports = noteModel;
