import type{ Request, Response } from "express";
import { pool } from "../db/pool";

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

export { updateUser };