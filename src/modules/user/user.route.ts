import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();
//! create user
router.post("/", userController.createUser);
//!fetch users
router.get("/", userController.getAllUsers);
//!fetch single user
router.get("/:id", userController.getSingleUser);
//! update user
router.put("/:id", userController.updateUser);
//! delete user
router.delete("/:id", userController.deleteUser);

export const userRoutes = router;
