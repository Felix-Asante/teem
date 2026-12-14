"use client";

import { Button } from "@/ui/button";
import { useToast } from "@/ui/toast";
import { en } from "@/messages/en";

export function CopyLink({ url }: { url: string }) {
  const toast = useToast();
  return (
    <Button
      kind="secondary"
      onClick={async () => {
        await navigator.clipboard.writeText(url);
        toast(en.dashboard.copied);
      }}
    >
      {en.dashboard.copy}
    </Button>
  );
}
