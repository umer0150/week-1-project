import express from "express";
import type { Application } from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes";
import getAllUsers from "./routes/allUser.routes";
import updateUser from "./routes/updateUser.routes";
import deleteUser from "./routes/deleteUser.routes";

dotenv.config();

const app: Application = express();

app.use(express.json());

app.use("/api/", userRoutes);
app.use("/api/", getAllUsers);
app.use("/api/", updateUser);
app.use("/api/", deleteUser);

export default app;