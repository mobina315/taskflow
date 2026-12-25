import { useState } from "react";
import { projectService } from "../services/projectService";
import type { Project } from "../types/project";

export function useProjects() {
  const [projects, setProjects] = useState(projectService.list);

  function createProject(item: Project) {
    setProjects((previous) => projectService.create(previous, item));
  }

  function activateProject(name: string) {
    setProjects((previous) => projectService.activate(previous, name));
  }

  return { projects, createProject, activateProject };
}
