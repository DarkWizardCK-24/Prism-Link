import { ButtonLink } from "@/components/ui/Button";
import { MessageScreen } from "@/components/ui/Screen";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <MessageScreen code="404" title="This page doesn't exist">
      <ButtonLink href="/signup" size="lg">
        Create your own page
      </ButtonLink>
    </MessageScreen>
  );
}
