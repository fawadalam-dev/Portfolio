import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const port = Number(process.env.PORT) || 5000;

try {
  await connectDatabase();
} catch (error) {
  console.error("MongoDB connection failed:", error.message);
  console.warn("The API will start without MongoDB; contact messages will not be stored.");
}

app.listen(port, () => {
  console.info(`Portfolio API listening on port ${port}.`);
});
