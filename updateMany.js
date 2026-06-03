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

    // Update all documents where the course is "BCA" and change the city to "Mumbai"
    const updateResult = await collection.updateMany(
      { course: "BCA" },  // Filter
      { $set: { city: "Mumbai" } }  // Update operation
    );

    console.log(`${updateResult.matchedCount} document(s) matched, ${updateResult.modifiedCount} document(s) updated`);

  } finally {
    // Close the connection
    await client.close();
    console.log("Connection closed");
  }
}

// Run the function
run().catch(console.error);
