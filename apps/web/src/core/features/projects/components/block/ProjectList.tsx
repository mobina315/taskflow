import { Button, ListRow } from "@taskflow/ui";
import { Plus } from "lucide-react";
import { numberFa } from "@/core/features/shared/utils/persian";
import type { Project } from "../../types/project";

interface ProjectListProps {
  projects: Project[];
  counts: ReadonlyMap<string, number>;
  onCreate: () => void;
  onSelect: (name: string) => void;
}
export function ProjectList({
  projects,
  counts,
  onCreate,
  onSelect,
}: ProjectListProps) {
  return (
    <>
      <Button size="sm" onClick={onCreate}>
        <Plus size={16} /> ایجاد پروژه
      </Button>
      {projects.map((item) => (
        <ListRow key={item.name} onClick={() => onSelect(item.name)}>
          <bdi>{item.name}</bdi>
          <span>
            {item.pending
              ? "در انتظار شروع"
              : `${numberFa(counts.get(item.name) ?? 0)} وظیفه`}
          </span>
        </ListRow>
      ))}
    </>
  );
}
