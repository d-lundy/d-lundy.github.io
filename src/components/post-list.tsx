import { enterStyle } from "@lib/enter";
import { formatShort } from "@lib/format-date";

export interface PostSummary {
  description: string;
  pubDate: Date;
  readingMinutes: number;
  slug: string;
  tags: string[];
  title: string;
}

interface PostListProps {
  posts: PostSummary[];
  /** Offset so entry animations stay in sequence with whatever precedes the list. */
  startIndex?: number;
}

const PostList = ({ posts, startIndex = 0 }: PostListProps) => {
  if (posts.length === 0) {
    return (
      <p className="max-w-[52ch]">
        Nothing published yet. Posts live in <code>src/content/blog</code> and appear here once{" "}
        <code>draft</code> is false.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {posts.map((post, index) => (
        <li className="enter" key={post.slug} style={enterStyle(startIndex + index)}>
          <a className="card" href={`/blog/${post.slug}/`}>
            {/* Tags lead the card, as on the reference, so the subject is legible
                before the title is read. */}
            {post.tags.length > 0 && (
              <span className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span className="badge" key={tag}>
                    {tag}
                  </span>
                ))}
              </span>
            )}

            <h3 className="post-title mt-3.5">{post.title}</h3>

            <p className="mt-2.5 max-w-[68ch] text-[0.9375rem] leading-[1.65]">
              {post.description}
            </p>

            <span className="meta mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <time dateTime={post.pubDate.toISOString()}>{formatShort(post.pubDate)}</time>
              <span aria-hidden="true" className="opacity-40">
                &bull;
              </span>
              <span>{post.readingMinutes} min read</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default PostList;
