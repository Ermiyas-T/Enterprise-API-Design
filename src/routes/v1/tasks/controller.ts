import { prisma } from "../../../prisma-client.ts";
import type { Request, Response } from "express";
import EntityNotFoundError from "../../../errors/EntityNotFoundError.ts";

export async function getTask(req: Request, res: Response) {
  const { id } = req.params;
  const task = await prisma.task.findUnique({
    where: {
      id,
    },
  });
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
  const tasks = await prisma.task.findMany({
    where: {
      user_id: id,
    },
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
  await prisma.task.create({
    data: {
      user_id: req.auth?.payload.sub as string,
      ...req.body,
    },
  });
  return res.status(201).json({ message: "Task created successfully" });
}
export async function updateTask(req: Request, res: Response) {
  const { id } = req.params;
  const task = await prisma.task.update({
    where: {
      id,
      user_id: req.auth?.payload.sub as string,
    },
    data: {
      ...req.body,
    },
  });
  return res.status(200).json({
    message: "Task updated successfully",
    task,
  });
}
