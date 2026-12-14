"use client";

import { useEffect } from "react";
import { markRead } from "../inbox-actions";

/** Once the inbox is on screen, its unread rows count as read (plan M6.5). */
export function MarkRead({ ids }: { ids: string[] }) {
  const key = ids.join(",");
  useEffect(() => {
    if (key) void markRead(key.split(","));
  }, [key]);
  return null;
}
