import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import type { Role } from "../types";
import sendResponse from "../utils/sendResponse";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;
      //? check token exist ?
      if (!token) {
        return sendResponse(res, {
          statuscode: 401,
          success: false,
          message: "unauthorized access",
        });
      }
      //? verify token ?
      const decode = jwt.verify(token, config.jwt_secret) as JwtPayload;
      const result = await pool.query(
        `
    SELECT * FROM users WHERE email = $1
    `,
        [decode.email],
      );
      //? verify user exists
      if (result.rowCount === 0) {
        return sendResponse(res, {
          statuscode: 404,
          success: false,
          message: "user not found",
        });
      }
      //? verify user active ?
      if (!result.rows[0].is_active) {
        return sendResponse(res, {
          statuscode: 403,
          success: false,
          message: "forbidden",
        });
      }
      //? check role access for role specific route ?
      // console.log(roles,result.rows[0].role);
      if (roles.length && !roles.includes(result.rows[0].role)) {
        return sendResponse(res, {
          statuscode: 403,
          success: false,
          message: "forbidden",
        });
      }

      //? set user to req
      req.user = decode;
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
