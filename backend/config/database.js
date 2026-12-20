import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn("MONGO_URI is not configured. Contact messages will not be stored in MongoDB.");
    return false;
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  console.info("Connected to MongoDB.");
  return true;
}
