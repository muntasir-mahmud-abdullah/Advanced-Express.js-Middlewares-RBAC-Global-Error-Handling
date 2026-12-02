import type { Request, Response } from "express";
import { profileService } from "./profile.service";
import sendResponse from "../../utils/sendResponse";

const createProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createProfileToDB(req.body);
    // console.log(result);
    sendResponse(res, {
      statuscode: 201,
      success: true,
      message: "Profile created",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statuscode: 500,
      success: false,
      message: error?.message,
      data: error,
    });
  }
};
export const profileController = {
  createProfile,
};
