export interface Activity {
  id: number;
  actor: string;
  message: string;
  time: string;
  mark: "done" | "review" | "add" | "edit";
}
