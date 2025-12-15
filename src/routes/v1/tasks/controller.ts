import type { Request, Response } from "express";
import EntityNotFoundError from "../../../errors/EntityNotFoundError.ts";
export function getTasks(req: Request, res: Response) {
  return res.status(200).json([]);
}
export function getTask(req: Request, res: Response) {
  throw new EntityNotFoundError({
    message: "Entity not found",
    statusCode: 404,
    code: "ERR_NF",
  });
  return res.status(200).json({
    id: 1,
    name: "Task 1",
  });
}
