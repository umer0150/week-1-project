import express, { Router } from "express";
import { deleteUser } from "../controllers/deleteUser.controller";

const router: Router = express.Router();

router.delete("/user/:id", deleteUser);

export default router;