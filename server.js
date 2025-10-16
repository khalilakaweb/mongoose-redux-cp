const express = require("express");

require("dotenv").config();

const app = express();

const PORT = process.env.PORT;

app.listen(PORT, (err) => {
  err
    ? console.error(err)
    : console.log(`Server is running on http://127.0.0.1:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const connectDB = require("./config/connectDB");

connectDB();

const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: { type: String, required: true, unique: true },
  age: Number,
  favoritefoods: { type: [String], default: ["pizza", "burger", "pasta"] },
});

const Person = mongoose.model("Person", userSchema);

// Create and Save a Record of a Model:

const onePerson = {
  name: "khalil",
  age: 22,
  favoritefoods: ["pizza", "burger", "pasta"],
};

const createOnePerson = async (newPerson) => {
  try {
    const person = new Person(newPerson);
    const savedPerson = await person.save();
    console.log("Person saved:", savedPerson);
  } catch (error) {
    console.error("Error saving person:", error);
  }
};

createOnePerson(onePerson);

// Create Many Records with model.create()

const arrayOfPeople = [
  { name: "Alice", age: 25, favoritefoods: ["salad", "sushi"] },
  { name: "Bob", age: 30, favoritefoods: ["steak", "fries"] },
  { name: "Charlie", age: 28, favoritefoods: ["pasta", "ice cream"] },
];

const createManyPeople = async (peopleArray) => {
  try {
    const savedPeople = await Person.create(peopleArray);
    console.log("People saved:", savedPeople);
  } catch (error) {
    console.error("Error saving people:", error);
  }
};

//createManyPeople(arrayOfPeople);

// Use model.find() to Search Your Database

const findPeopleByName = async (personName) => {
  try {
    const people = await Person.find({ name: personName });
    console.log(`People found with name ${personName}:`, people);
  } catch (error) {
    console.error("Error finding people by name:", error);
  }
};

//findPeopleByName("khalil");

// Use model.findOne() to Return a Single Matching Document from Your Database

const findOneByFood = async (food) => {
  try {
    const person = await Person.findOne({ favoritefoods: food });
    console.log(`Person found who likes ${food}:`, person);
  } catch (error) {
    console.error("Error finding person by food:", error);
  }
};

//findOneByFood("pizza");

// Use model.findById() to Search Your Database By _id
const findPersonById = async (personId) => {
  try {
    const person = await Person.findById(personId);
    console.log(`Person found with ID ${personId}:`, person);
  } catch (error) {
    console.error("Error finding person by ID:", error);
  }
};

//findPersonById("64b4f0f4c8e4f2b1d6e4c123");

// Perform Classic Updates by Running Find, Edit, then Save

const findEditThenSave = async (personId) => {
  const foodToAdd = "hamburger";
  try {
    const person = await Person.findById(personId);
    if (!person) {
      console.log("Person not found");
      return;
    }
    person.favoritefoods.push(foodToAdd);
    const updatedPerson = await person.save();
    console.log("Updated person:", updatedPerson);
  } catch (error) {
    console.error("Error updating person:", error);
  }
};
//findEditThenSave("64b4f0f4c8e4f2b1d6e4c123");

// Perform New Updates on a Document Using model.findOneAndUpdate()

const findAndUpdate = async (personName) => {
  const ageToSet = 20;
  try {
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: ageToSet },
      { new: true }
    );
    console.log("Updated person:", updatedPerson);
  } catch (error) {
    console.error("Error updating person:", error);
  }
};
//findAndUpdate("khalil");

// Delete One Document Using model.findByIdAndRemove

const removeById = async (personId) => {
  try {
    const removedPerson = await Person.findByIdAndRemove(personId);
    console.log("Removed person:", removedPerson);
  } catch (error) {
    console.error("Error removing person:", error);
  }
};
//removeById("64b4f0f4c8e4f2b1d6e4c123");
// Delete Many Documents with model.remove()
const removeManyPeople = async (personName) => {
  try {
    const result = await Person.delete;
    Many({ name: personName });
    console.log(
      `Number of people removed with name ${personName}:`,
      result.deletedCount
    );
  } catch (error) {
    console.error("Error removing people:", error);
  }
};
//removeManyPeople("Mary");

// Chain Search Query Helpers to Narrow Search Results
const queryChain = async (food) => {
  const limitNumber = 2;
  const sortBy = "name";
  try {
    const people = await Person.find({ favoritefoods: food })
      .sort({ [sortBy]: 1 })
      .limit(limitNumber)
      .select("-age");

    console.log(
      `People who like ${food}, sorted by ${sortBy}, limited to ${limitNumber}, without age:`,
      people
    );
  } catch (error) {
    console.error("Error in query chain:", error);
  }
};
//queryChain("burritos");

