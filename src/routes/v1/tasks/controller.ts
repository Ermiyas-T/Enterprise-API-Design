import { Request, Response } from "express";
export function getTasks(req: Request, res: Response) {
  return res.status(200).json([]);
}
export function getTask(req: Request, res: Response) {
  return res.status(200).json({
    id: 1,
    name: "Task 1",
  });
}
