import { Request, Response } from "express";
export function getProjects(req: Request, res: Response) {
  const projects = ["p1", "p2", "p3"];
  return res.json({
    success: true,
    data: projects,
  });
}
export function getProjectsTasks(req: Request, res: Response) {
  const projects = [{ pName: "some", tasks: ["tp1", "tp2", "tp3"] }];
  return res.json({
    success: true,
    data: projects,
  });
}
