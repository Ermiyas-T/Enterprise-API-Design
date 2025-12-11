import { Request, Response } from "express";
export function getTasks(req: Request, res: Response) {
  return res.json(["task1", "task2", "task3"]);
}
export function getTask(req: Request, res: Response) {
  const task = "task1";
  return res.json({
    sucess: true,
    data: task,
  });
}
