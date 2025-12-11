import express, { Router } from "express";
import { getTask, getTasks } from "./controller.ts";
const tasks: Router = express.Router();

tasks.get("/", getTasks);
tasks.get("/:id", getTask);
export default tasks;
