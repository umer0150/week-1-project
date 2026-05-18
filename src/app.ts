import express from "express";
import type { Application } from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes";

dotenv.config();

const app: Application = express();

app.use(express.json());

app.use("/api/", userRoutes);

export default app;