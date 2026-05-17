import type{ Request, Response } from "express";
import { pool } from "../db/pool";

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

export { deleteUser };