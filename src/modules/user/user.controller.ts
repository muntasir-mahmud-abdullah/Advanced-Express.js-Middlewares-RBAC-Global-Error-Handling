import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserToDB(req.body);
    // console.log(result);
    res.status(201).json({
      success: true,
      message: "User created",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
};
const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersFromDB();
    res.status(200).json({
      success: true,
      message: "Users retrieved",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
};
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (typeof id !== "string" || !id.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }
    const result = await userService.getSingleUserFromDB(id);
    if (result.rows.length !== 0) {
      res.status(200).json({
        success: true,
        message: "User retrieved",
        data: result.rows[0],
      });
    } else {
      throw new Error("User not found");
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
};
const updateUser = async (req: Request, res: Response) => {
  const id = req.params.id;

  if (typeof id !== "string" || !id.trim()) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID",
    });
  }

  try {
    const result = await userService.updateUserToDB(req.body, id);

    // console.log(result);
    if (result?.rowCount !== null) {
      res.status(201).json({
        success: true,
        message: "User updated",
        data: result.rows[0],
      });
    } else {
      throw new Error("failed to update");
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
};
const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (typeof id !== "string" || !id.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }
    const result = await userService.deleteUserFromDB(id);
    // console.log(result);
    if (result.rowCount !== 0) {
      res.status(200).json({
        success: true,
        message: "user deleted",
      });
    } else {
      throw new Error("user don't exist");
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};
