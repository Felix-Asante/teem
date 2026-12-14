"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/features/auth";
import { Button } from "@/ui/button";
import { en } from "@/messages/en";

export function SignOut() {
  const router = useRouter();
  return (
    <Button kind="text" onClick={async () => (await authClient.signOut(), router.push("/"))}>
      {en.dashboard.signOut}
    </Button>
  );
}
