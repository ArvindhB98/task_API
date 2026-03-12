import { pool } from "../config/db"
import { Task } from "../models/taskModels"
import { Request, Response } from "express"


export const createTask = async (req: Request, res: Response) => {
    try {
        const { title, description }: Task = req.body

        if (!title || !description) {
            return res.status(400).json({ messgae: "All fields are required" })
        }

        const result = await pool.query("INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *", [title, description])

        res.status(201).json(result.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "Server Error" })
    }
}

export const getTasks = async (req: Request, res: Response) => {
    const result = await pool.query("SELECT * FROM tasks ORDER By id DESC");
    res.json(result.rows)
}

export const updateTask =async (req : Request, res : Response) => {
    const id = req.params.id;
    const {title, description, is_completed}: Task = req.body

    const result = await pool.query(`UPDATE tasks SET title=$1, description=$2, is_completed=$3 WHERE id=$4 RETURNING *`, [title, description, is_completed, id ]);

    res.json(result.rows[0]);
}

export const deleteTask = async( req: Request, res: Response) => {
    const id= req.params.id;
    await pool.query("DELETE FROM tasks WHERE id=$1", [id]);
    res.json({message : "Task deleted"})
}