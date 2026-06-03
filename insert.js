// Import MongoClient from the mongodb package
const { MongoClient } = require('mongodb');

// MongoDB URI (Default local connection)
const uri = "mongodb://localhost:27017"; // or your MongoDB connection string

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

    // Insert a single document using insertOne()
    const singleInsertResult = await collection.insertOne({
      name: "bikash",
      age: 22,
      course: "BCA",
      city: "Kharagpur"
    });
   console.log(`Inserted one document with _id: ${singleInsertResult.insertedId}`);

    // Insert multiple documents using insertMany()
    const multipleInsertResult = await collection.insertMany([
      { name: "Riya", age: 21, course: "B.Sc", city: "Delhi" },
      { name: "Amit", age: 23, course: "MCA", city: "Kolkata" },
      { name: "Priya", age: 22, course: "MBA", city: "Mumbai" },
      { name: "Arjun", age: 24, course: "B.Tech", city: "Chennai" }
    ]);
    console.log(`Inserted ${multipleInsertResult.insertedCount} documents`);

  } finally {
    // Close the connection
    await client.close();
    console.log("Connection closed");
  }
}

// Run the function
run().catch(console.error);
