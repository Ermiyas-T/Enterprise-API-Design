import type { Request, Response } from "express";
import EntityNotFoundError from "../../../errors/EntityNotFoundError.ts";
import { repository } from "../../../data/repository/index.ts";

export async function getTask(req: Request, res: Response) {
  const { id } = req.params;
  const task = await repository.getTask(id);
  if (!task) {
    throw new EntityNotFoundError({
      message: "Task not found",
      statusCode: 404,
      code: "ERR_NF",
    });
  }
  return res.status(200).json(task);
}
export async function getTasks(req: Request, res: Response) {
  const { id } = req.params;
  const tasks = await repository.listTasks({
    limit: 10,
  });
  if (!tasks) {
    throw new EntityNotFoundError({
      message: "Tasks are not found",
      statusCode: 404,
      code: "ERR_NF",
    });
  }
  return res.status(200).json(tasks);
}
export async function createTask(req: Request, res: Response) {
  await repository.createTask({
    ...req.body,
    user_id: req.auth?.payload.sub as string,
  });
  return res.status(201).json({ message: "Task created successfully" });
}
export async function updateTask(req: Request, res: Response) {
  const { id } = req.params;
  const task = await repository.updateTask(
    id,
    req.body,
    req.auth?.payload.sub as string
  );
  return res.status(200).json({
    message: "Task updated successfully",
    task,
  });
}
