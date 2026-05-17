import express, { Router } from "express";
import { updateUser } from "../controllers/updateUsers.controller";

const router: Router = express.Router();

router.post("/user/:id", updateUser);

export default router;