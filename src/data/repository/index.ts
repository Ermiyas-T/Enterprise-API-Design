import BaseRepository from "./BaseRepository.ts";
import { AddTaskRepository } from "./AddTaskRepository.ts";
import { AddProjectRepository } from "./AddProjectRepository.ts";

export const repository = new (AddProjectRepository(
  AddTaskRepository(BaseRepository)
))();
