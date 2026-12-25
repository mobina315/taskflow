import { ListRow } from "@taskflow/ui";
import { numberFa } from "@/core/features/shared/utils/persian";

interface MemberListProps {
  members: readonly string[];
  counts: ReadonlyMap<string, number>;
  onSelect: (name: string) => void;
}
export function MemberList({ members, counts, onSelect }: MemberListProps) {
  return members.map((name) => (
    <ListRow key={name} onClick={() => onSelect(name)}>
      {name}
      <span>{numberFa(counts.get(name) ?? 0)} وظیفه</span>
    </ListRow>
  ));
}
