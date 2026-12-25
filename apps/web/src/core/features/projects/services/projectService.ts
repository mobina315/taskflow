import { initialProjects } from "../mock-data/projects";
import type { Project } from "../types/project";

export interface ProjectService {
  list(): Project[];
  create(projects: Project[], item: Project): Project[];
  activate(projects: Project[], name: string): Project[];
}

export const projectService: ProjectService = {
  list: () => initialProjects,
  create: (projects, item) => [item, ...projects],
  activate: (projects, name) =>
    projects.map((project) =>
      project.name === name && project.pending
        ? { ...project, pending: false }
        : project,
    ),
};
