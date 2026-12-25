import { useState } from "react";

export function useDisplaySettings() {
  const [showActivity, setShowActivity] = useState(true);
  const [compact, setCompact] = useState(false);
  return { showActivity, setShowActivity, compact, setCompact };
}
