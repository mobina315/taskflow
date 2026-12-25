import { useState } from "react";
import { activityService } from "../services/activityService";
import type { Activity } from "../types/activity";

export function useActivity(currentUser: string) {
  const [activities, setActivities] = useState(activityService.list);
  function record(message: string, mark: Activity["mark"]) {
    const time = new Date().toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setActivities((previous) =>
      activityService.record(previous, {
        actor: currentUser,
        message,
        time,
        mark,
      }),
    );
  }

  return { activities, record };
}
