import express, { Router } from "express";
// import route handler in v1
import tasks from "./tasks/index.ts";
import projects from "./projects/index.ts";
// pass the requests from the routes to controllers

const v1: Router = express.Router();
v1.use("/tasks", tasks);
v1.use("/projects", projects);
export default v1;
