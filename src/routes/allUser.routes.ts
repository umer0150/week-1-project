import express, { Router } from "express";
import { getAllUsers } from "../controllers/allUsers.controller";

const router: Router = express.Router();

router.get("/users", getAllUsers);

export default router;