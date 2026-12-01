import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { Pool } from "pg";
import config from "./config";
const app: Application = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
  connectionString: config.connection_string,
});
const initDB = async () => {
  try {
    await pool.query(
      `CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        age INT,
        is_active BOOLEAN DEFAULT true,

        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
        )`,
    );
    console.log("database connected !!");
  } catch (error) {
    console.log(error);
  }
};

initDB();

app.get("/", (req: Request, res: Response) => {
  // res.send ("This is Root Route")
  res.status(200).json({
    success: true,
    message: "This is Root Route",
  });
});
//! create user
app.post("/api/v1/users", async (req: Request, res: Response) => {
  const { name, email, password, age } = req.body;
  try {
    const result = await pool.query(
      `
            INSERT INTO users(name, email, password, age)
            VALUES($1,$2,$3,$4) RETURNING *
        `,
      [name, email, password, age],
    );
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
});

//!fetch users
app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
            SELECT * FROM users
            `);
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
});
//!fetch single user
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `
            SELECT * FROM users WHERE id = $1
            `,
      [req.params.id],
    );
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
});

//! update user
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  const id = req.params.id;
  const { name, email, password, age, is_active } = req.body;
  try {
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
});

//! delete user
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `
        DELETE FROM users WHERE id = $1
        `,
      [req.params.id],
    );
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
});

app.listen(config.port, () => {
  console.log(`app is running at port ${config.port}`);
});
