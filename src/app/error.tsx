"use client";

import Button from "@/components/ui/Button";
import { MessageScreen } from "@/components/ui/Screen";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <MessageScreen title="Something went wrong" text="Please try again. If it keeps happening, reload the page.">
      <Button size="lg" onClick={retry}>
        Try again
      </Button>
    </MessageScreen>
  );
}
