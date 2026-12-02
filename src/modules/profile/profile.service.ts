import { pool } from "../../db";
import type { IProfile } from "./profile.interface";

const createProfileToDB = async (payload: IProfile) => {
  const { user_id, bio,address,phone } = payload;
  const result = await pool.query(
    `
            INSERT INTO profile(user_id, bio,address,phone)
            VALUES($1,$2,$3,$4) RETURNING *
        `,
    [user_id, bio,address,phone],
  );
  return result;
};
export const profileService = {
    createProfileToDB
}