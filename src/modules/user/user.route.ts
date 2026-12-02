import { Router } from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();
//! create user
router.post("/", userController.createUser);
//!fetch users
router.get("/",auth(USER_ROLE.admin,USER_ROLE.user), userController.getAllUsers);
//!fetch single user
router.get("/:id", userController.getSingleUser);
//! update user
router.put("/:id", userController.updateUser);
//! delete user
router.delete("/:id", userController.deleteUser);

export const userRoutes = router;
