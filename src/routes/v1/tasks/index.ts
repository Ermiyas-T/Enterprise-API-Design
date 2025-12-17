import express, { Router } from "express";
import { getTask, getTasks } from "./controller.ts";
import AuthenticateUser from "../../../middleware/authenticate-user.ts";
const tasks: Router = express.Router();
tasks.use(AuthenticateUser);
tasks.get("/", getTasks);
tasks.get("/:id", getTask);
export default tasks;
