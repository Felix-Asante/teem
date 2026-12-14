"use client";

import { useEffect, useState } from "react";
import { handleProblem } from "@/features/profile";
import { checkHandle, type HandleStatus } from "../claim-actions";

type Status = HandleStatus | { status: "checking" };

/** Checks a handle as it's typed: rules first in the browser, then availability on the server. */
export function useHandleStatus(handle: string, name: string): Status {
  const [result, setResult] = useState<{ handle: string; status: HandleStatus } | null>(null);
  const problem = handleProblem(handle);

  useEffect(() => {
    if (problem) return;
    let current = true;
    const timer = setTimeout(async () => {
      const status = await checkHandle(handle, name);
      if (current) setResult({ handle, status });
    }, 300);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [handle, name, problem]);

  if (problem) return { status: problem };
  return result?.handle === handle ? result.status : { status: "checking" };
}
