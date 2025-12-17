import express, { Router } from "express";
import { listProjects, getProject, listProjectTasks } from "./controller.ts";
import AuthenticateUser from "../../../middleware/authenticate-user.ts";
const projects: Router = express.Router();
projects.use(AuthenticateUser);
projects.get("/", listProjects);
projects.get("/:id", getProject);
projects.get("/:id/tasks", listProjectTasks);
export default projects;
