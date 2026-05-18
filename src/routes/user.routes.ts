import express, { Router } from "express";
import { getSingleUser, registerUser } from "../controllers/user.controller";
import { updateUser } from "../controllers/user.controller";
import { deleteUser } from "../controllers/user.controller";
import { getAllUsers } from "../controllers/user.controller";

const router: Router = express.Router();

router.post("/user", registerUser);

router.get("/user", getAllUsers);

router.get("/user/:id" , getSingleUser)

router.patch("/user/:id", updateUser);

router.delete("/user/:id", deleteUser);

export default router;