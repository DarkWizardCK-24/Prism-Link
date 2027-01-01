import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicPage from "@/features/public-page/PublicPage";
import { SITE_NAME } from "@/lib/site";
import { validateUsername } from "@/lib/username";

type Props = PageProps<"/[username]">;

async function usernameOf({ params }: Props) {
  const username = (await params).username.toLowerCase();
  if (validateUsername(username)) notFound();
  return username;
}

// The name alone is enough for a good share preview, and avoids a second database read per visit.
export async function generateMetadata(props: Props): Promise<Metadata> {
  const username = await usernameOf(props);
  const title = `@${username}`;
  const description = `Everything @${username} shares, in one place.`;
  const url = `/${username}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // Replaces the site-wide values, so the name and picture have to be repeated.
    openGraph: { title, description, url, type: "profile", username, siteName: SITE_NAME, images: "/opengraph-image" },
  };
}

export default async function UsernamePage(props: Props) {
  return <PublicPage username={await usernameOf(props)} />;
}
