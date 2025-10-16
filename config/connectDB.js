
const mongoose = require("mongoose");

require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log("MongoDB connected");
  } 
  catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  } 
};

const DB_URI = process.env.DB_URI;

module.exports = connectDB;