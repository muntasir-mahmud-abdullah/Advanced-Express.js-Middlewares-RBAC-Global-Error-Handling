import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from 'jsonwebtoken';
import config from "../../config";

const loginUserIntoApp = async(payload: {email: string, password: string}) => {
    const {email, password } = payload;
    //? fetch existing user with this email
    const result = await pool.query(`
        SELECT * FROM users WHERE email = $1
        `, [email]);
        //? if user exist ?
        if(result.rowCount ===0){
            throw new Error('user not found');
        }
        //? if password match ?
        const matchPassword = await bcrypt.compare(password,result.rows[0].password)
        if(!matchPassword) {
            throw new Error("wrong password");
        }
        //? if user active ?
        if(!result.rows[0].is_active) {
            throw new Error("access denied");
        }
        delete result.rows[0].password;
        //? successfull so generate jwt token

        const jwtPayload = { 
            id: result.rows[0].id,
            name: result.rows[0].name,
            email: result.rows[0].email,
            role: result.rows[0].role
        }
    const accessToken = jwt.sign(jwtPayload,config.jwt_secret,{expiresIn: "1d"});
    return {accessToken,user:result.rows[0]}
        

}

export const authService = {loginUserIntoApp};

