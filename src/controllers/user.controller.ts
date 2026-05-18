import type { Request, Response } from "express";
import { pool } from "../db/pool";

// Create User

const registerUser = async (req: Request, res: Response):Promise<void> => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      res.status(400).json({
        success: false,
        message: "All fields are required",
      });
      return;
    }

    const existingUser = await pool.query(
      `SELECT * FROM userss WHERE email = $1`,
      [email]
    );

    if (existingUser.rows.length > 0) {
      res.status(400).json({
        success: false,
        message: "Email already exists",
      });
      return;
    }

    const result = await pool.query(
      `INSERT INTO userss (username, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, created_at`,
      [username, email, password]
    );

    console.log(result.rows[0]);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get All Users

const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(`SELECT * FROM userss`);
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

// Get Single User

const getSingleUser =async (req:Request , res:Response)=>{
  try {
    const {id} = req.params;

    const existingUser = await pool.query(`SELECT id from userss where id = $1`,[id])

    if(existingUser.rows.length ===0){
      res.status(404).json({
        success:false,
        message:"User not Found"
      })
    }

    const result = await pool.query(`SELECT * FROM userss WHERE id = $1`,[id])

    res.status(200).json(result.rows)

  } catch (error) {
    
  }
}

// Update User

const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    const userExists = await pool.query(`SELECT id FROM userss WHERE id = $1`, [id]);

    if (userExists.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
      return;
    }

    const result = await pool.query(
      `UPDATE userss
       SET
         username = COALESCE($1, username),
         email    = COALESCE($2, email),
         password = COALESCE($3, password)
       WHERE id = $4
       RETURNING id, username, email, created_at`,
      [username, email, password, id]
    );

    console.log(result.rows[0]);

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Delete User

const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const userExists = await pool.query(`SELECT id FROM userss WHERE id = $1`, [id]);

    if (userExists.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
      return;
    }

    const result = await pool.query(
      `DELETE FROM userss WHERE id = $1 RETURNING id, username, email`,
      [id]
    );

    console.log(result.rows[0]);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export { registerUser ,updateUser, deleteUser , getAllUsers ,getSingleUser };