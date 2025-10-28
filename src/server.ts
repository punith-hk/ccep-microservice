import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./app";

dotenv.config();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ccep";

async function start() {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`Server running on :${PORT}`));
}
start().catch(err => {
  console.error(err);
  process.exit(1);
});
