import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { IUser } from "./user.interface";

const createUserToDB = async (payload: IUser) => {
  const { name, email, password, age } = payload;
  const hashPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `
            INSERT INTO users(name, email, password, age)
            VALUES($1,$2,$3,$4) RETURNING *
        `,
    [name, email, hashPassword, age],
  );
  delete result.rows[0].password;
  return result;
};
const getAllUsersFromDB = async () => {
  const result = await pool.query(`
            SELECT * FROM users
            `);
  return result;
};
const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
            SELECT * FROM users WHERE id = $1
            `,
    [id],
  );
  return result;
};
const updateUserToDB = async (payload: Partial<IUser>, id: string) => {
  const { name, email, password, age, is_active } = payload;
  const result = await pool.query(
    `
            UPDATE users
            SET name = COALESCE($1,name),
            email = COALESCE($2,email),
            password = COALESCE($3,password),
            age = COALESCE($4,age),
            is_active = COALESCE($5, is_active),
            updated_at = NOW()
            WHERE id = $6 RETURNING *
        `,
    [name, email, password, age, is_active, id],
  );
  return result;
};
const deleteUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
        DELETE FROM users WHERE id = $1
        `,
    [id],
  );
  return result;
};

export const userService = {
  createUserToDB,
  getAllUsersFromDB,
  getSingleUserFromDB,
  updateUserToDB,
  deleteUserFromDB,
};
