import { initialActivities } from "../mock-data/activities";
import type { Activity } from "../types/activity";

export const activityService = {
  list: (): Activity[] => initialActivities,
  record(previous: Activity[], entry: Omit<Activity, "id">): Activity[] {
    return [{ id: previous[0].id + 1, ...entry }, ...previous.slice(0, 2)];
  },
};
