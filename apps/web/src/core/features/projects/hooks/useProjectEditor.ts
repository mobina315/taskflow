import { useState, type FormEvent } from "react";
import type { Project } from "../types/project";
import { validateProject } from "../utils/validateProject";

export function useProjectEditor(
  projects: Project[],
  onSave: (project: Project) => void,
) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("name")).trim();
    const message = validateProject(name, projects);
    if (message) return setError(message);
    onSave({ name, pending });
  }

  return { pending, setPending, error, setError, submit };
}
