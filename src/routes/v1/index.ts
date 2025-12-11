import express, { Router } from "express";
// import route handler in v1
import { getTask, getTasks } from "./tasks.controller.ts";
import { getProjects, getProjectsTasks } from "./projects.controller.ts";

// pass the requests from the routes to controllers

export const v1: Router = express.Router();
v1.get("/tasks", getTasks);
v1.get("/tasks/:id", getTask);
v1.get("/projects", getProjects);
v1.get("/projects/:id/tasks", getProjectsTasks);
