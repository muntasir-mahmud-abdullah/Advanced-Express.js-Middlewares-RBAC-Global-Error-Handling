import type { Request, Response } from "express";
import { authService } from "./user.service";
import { access } from "fs";

const loginUser = async(req:Request,res:Response) => {
    try {
    const result = await authService.loginUserIntoApp(req.body);  
    res.status(201).json({
        success: true,
        message: "successfully logged in",
        data: result
    })  
    } catch (error:any) {
        res.status(401).json({
            success: false,
            message: "invalid credentials",
            data: error.message
        })
    }
    
}

export const authController = {loginUser};