import dns from "node:dns";
import mongoose from "mongoose";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

export async function connectDB() {
  console.log("Connecting to MongoDB...");

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing from .env file");
  }

  await mongoose.connect(uri, {
    dbName: "ebd-bnb",
  });

  console.log("Connected to MongoDB");
}