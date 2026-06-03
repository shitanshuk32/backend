const mongoose = require("mongoose");

//Create a schema as to describe how the data will store in the database.

const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
});

//Create a model as to create a collection in the database.

const noteModel = mongoose.model("note", noteSchema);

module.exports = noteModel;
