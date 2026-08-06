import type { PostSummary } from "@components/post-list";
import { readingMinutes } from "@lib/reading-time";
import { getCollection } from "astro:content";

/** Published posts, newest first. */
export const getPosts = async (): Promise<PostSummary[]> => {
  const entries = await getCollection("blog", ({ data }) => !data.draft);

  return entries
    .toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((entry) => ({
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      readingMinutes: readingMinutes(entry.body ?? ""),
      slug: entry.id,
      tags: entry.data.tags,
      title: entry.data.title,
    }));
};
