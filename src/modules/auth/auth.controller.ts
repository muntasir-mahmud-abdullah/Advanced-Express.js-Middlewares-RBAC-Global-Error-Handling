import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { access } from "fs";
import sendResponse from "../../utils/sendResponse";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoApp(req.body);
    sendResponse(res, {
      statuscode: 201,
      success: true,
      message: "successfully logged in",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 401,
      success: false,
      message: "invalid credentials",
      data: error.message,
    });
  }
};

export const authController = { loginUser };
