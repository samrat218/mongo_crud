// Import MongoClient from the mongodb package
const { MongoClient } = require('mongodb');

// MongoDB URI (Default local connection)
const uri = "mongodb://localhost:27017";

// Create a new MongoClient
const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });

async function run() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("Connected to MongoDB");

    // Use the 'project_job' database
    const database = client.db("project_job");//change to your  databse name 

    // Select the 'students' collection
    const collection = database.collection("students");

    // Find a single document where the name is "Samrat"
    const student = await collection.findOne({ name: "bikash" });

    console.log("Student Found:", student);

  } finally {
    // Close the connection
    await client.close();
    console.log("Connection closed");
  }
}

// Run the function
run().catch(console.error);
