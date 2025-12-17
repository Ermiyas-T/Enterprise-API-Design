import { Request, Response } from "express";
import { prisma } from "../../../prisma-client.ts";
import EntityNotFoundError from "../../../errors/EntityNotFoundError.ts";
export async function listProjects(req: Request, res: Response) {
  const projects = await prisma.project.findMany({
    where: {
      user_id: req.params.id,
    },
  });
  if (!projects) {
    throw new EntityNotFoundError({
      message: "Projects are not found",
      statusCode: 404,
      code: "ERR_NF",
    });
  }
  return res.status(200).json(projects);
}

export async function getProject(req: Request, res: Response) {
  const project = await prisma.project.findUnique({
    where: {
      id: req.params.id,
    },
  });
  if (!project) {
    throw new EntityNotFoundError({
      message: "Project not found",
      statusCode: 404,
      code: "ERR_NF",
    });
  }
  return res.status(200).json(project);
}
export async function listProjectTasks(req: Request, res: Response) {
  const tasks = await prisma.task.findMany({
    where: {
      project_id: req.params.id,
    },
  });
  if (!tasks) {
    throw new EntityNotFoundError({
      message: "Project's task not found",
      statusCode: 404,
      code: "ERR_NF",
    });
  }
  return res.status(200).json(tasks);
}
