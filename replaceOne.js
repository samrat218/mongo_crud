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

    // Replace a document where the name is "Samrat"
    const replaceResult = await collection.replaceOne(
      { name: "Samrat" },  // Filter
      { name: "Samrat", age: 23, course: "MCA", city: "Hyderabad" }  // New document
    );

    console.log(`${replaceResult.matchedCount} document(s) matched, ${replaceResult.modifiedCount} document(s) replaced`);

  } finally {
    // Close the connection
    await client.close();
    console.log("Connection closed");
  }
}

// Run the function
run().catch(console.error);
