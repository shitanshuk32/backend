const database = require("mongoose");

async function connectDB() {
  try {
    await database.connect(
      "mongodb+srv://shitanshuk32_db_user:9x2e6Z9bNh1rrluI@cluster0.jvsqldv.mongodb.net/notes-app",
    );
    console.log("Connected to MongoDB database");
  } catch (error) {
    console.log("Error connecting to MongoDB", error);
    process.exit(1);
  }
}

module.exports = connectDB;
