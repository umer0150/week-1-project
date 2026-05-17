import type{ Request, Response } from "express";
import { pool } from "../db/pool";

const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(`SELECT * FROM userss`);
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export { getAllUsers };