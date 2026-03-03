const mongoos = require("mongoose");


async function connectToDB() {
  try {
    await mongoos.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

module.exports = connectToDB;