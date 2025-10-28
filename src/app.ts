import express from "express";
import morgan from "morgan";
import cors from "cors";
import goalsRouter from "./routes/goals.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/goals", goalsRouter);

// Health endpoint
app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use(errorHandler);
export default app;
