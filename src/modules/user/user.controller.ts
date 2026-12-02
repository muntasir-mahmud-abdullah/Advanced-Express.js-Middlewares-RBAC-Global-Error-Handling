import type { Request, Response } from "express";
import { userService } from "./user.service";
import sendResponse from "../../utils/sendResponse";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserToDB(req.body);
    // console.log(result);
    sendResponse(res, {
      statuscode: 201,
      success: true,
      message: "User created",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: error?.message,
      error,
    });
  }
};
const getAllUsers = async (req: Request, res: Response) => {
  try {
      // console.log("From user controller ", req.user)
    const result = await userService.getAllUsersFromDB();
    sendResponse(res, {
      statuscode: 200,
      success: true,
      message: "Users retrieved",
      data: result.rows,
    });
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: error?.message,
      error,
    });
  }
};
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (typeof id !== "string" || !id.trim()) {
      return sendResponse(res, {
        statuscode: 400,
        success: false,
        message: "Invalid user ID",
      });
    }
    const result = await userService.getSingleUserFromDB(id);
    if (result.rows.length !== 0) {
      sendResponse(res, {
        statuscode: 200,
        success: true,
        message: "User retrieved",
        data: result.rows[0],
      });
    } else {
      throw new Error("User not found");
    }
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: error?.message,
      error,
    });
  }
};
const updateUser = async (req: Request, res: Response) => {
  const id = req.params.id;

  if (typeof id !== "string" || !id.trim()) {
    return sendResponse(res, {
      statuscode: 400,
      success: false,
      message: "Invalid user ID",
    });
  }

  try {
    const result = await userService.updateUserToDB(req.body, id);

    // console.log(result);
    if (result?.rowCount !== null) {
      sendResponse(res, {
        statuscode: 201,
        success: true,
        message: "User updated",
        data: result.rows[0],
      });
    } else {
      throw new Error("failed to update");
    }
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: error?.message,
      error,
    });
  }
};
const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (typeof id !== "string" || !id.trim()) {
      return sendResponse(res, {
        statuscode: 400,
        success: false,
        message: "Invalid user ID",
      });
    }
    const result = await userService.deleteUserFromDB(id);
    // console.log(result);
    if (result.rowCount !== 0) {
      sendResponse(res, {
        statuscode: 200,
        success: true,
        message: "user deleted",
      });
    } else {
      throw new Error("user don't exist");
    }
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: error.message,
      error,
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
