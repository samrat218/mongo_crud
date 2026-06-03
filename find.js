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
    const database = client.db("project_job");

    // Select the 'students' collection
    const collection = database.collection("students");

    // Find all documents in the 'students' collection
    const students = await collection.find().toArray(); // toArray() converts the cursor to an array

    console.log("All Students:", students);

  } finally {
    // Close the connection
    await client.close();
    console.log("Connection closed");
  }
}

// Run the function
run().catch(console.error);
