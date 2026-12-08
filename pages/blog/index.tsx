import Container from "components/Container";
import { getAllPosts } from "lib/blog";
import type { BlogPostSummary } from "lib/blog-shared";
import { formatPostDate } from "lib/blog-shared";
import type { GetStaticProps } from "next";
import Link from "next/link";

type BlogPageProps = {
  posts: BlogPostSummary[];
};

const featuredPostDetails = [
  {
    slug: "deploying-a-simple-html-page-using-a-self-hosted-gitlab-runner",
    topic: "Deployment",
    summary: "Deploy a simple site with GitLab CI/CD and a self-hosted runner.",
  },
  {
    slug: "does-sort-ever-sort-anything",
    topic: "JavaScript",
    summary: "Why sorting numbers with JavaScript can give a surprising result.",
  },
  {
    slug: "css-art-instagram-logo-with-pure-css",
    topic: "CSS",
    summary: "Building an Instagram logo using only CSS.",
  },
] as const;

export default function Blog({ posts }: BlogPageProps) {
  const featuredPosts = featuredPostDetails.flatMap((details) => {
    const post = posts.find((candidate) => candidate.slug === details.slug);
    return post ? [{ ...post, ...details }] : [];
  });

  const postsByYear = posts.reduce<Record<string, BlogPostSummary[]>>(
    (groups, post) => {
      const year = new Date(post.date).getUTCFullYear().toString();
      groups[year] ??= [];
      groups[year].push(post);
      return groups;
    },
    {},
  );
  const postsByNewestYear = Object.entries(postsByYear).sort(
    ([yearA], [yearB]) => Number(yearB) - Number(yearA),
  );

  return (
    <Container
      title="Writing — Charles Kasasira"
      description="Notes from Charles Kasasira on software, systems, and the things he is learning."
    >
      <div className="mx-auto w-full max-w-5xl pb-8 pt-[5vh]">
        <header className="mb-10 max-w-3xl">
          <p className="studio-page-kicker mb-4">Writing</p>
          <h1 className="editorial-title">Notes from building software.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--site-muted)]">
            Tutorials, experiments, and lessons from the work I do.
          </p>
        </header>

        {featuredPosts.length > 0 && (
          <section aria-labelledby="featured-writing" className="mb-14">
            <h2
              id="featured-writing"
              className="studio-label mb-3 border-b border-[var(--site-rule)] pb-3 text-[var(--site-muted)]"
            >
              Start here
            </h2>
            <ol className="grid gap-x-8 md:grid-cols-3">
              {featuredPosts.map((post) => (
                <li key={post.slug} className="border-b border-[var(--site-rule)] md:border-b-0">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col py-5 md:pb-0"
                  >
                    <span className="studio-caption mb-3 uppercase tracking-wider">
                      {post.topic} · {post.readingMinutes} min read
                    </span>
                    <h3 className="text-xl font-medium leading-snug tracking-[-0.015em] transition group-hover:translate-x-1">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--site-muted)]">
                      {post.summary}
                    </p>
                    <span aria-hidden="true" className="mt-4 text-lg transition group-hover:translate-x-1">
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="space-y-14" aria-label="All writing">
          {postsByNewestYear.map(([year, yearPosts]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2
                id={`year-${year}`}
                className="studio-label mb-3 border-b border-[var(--site-rule)] pb-3 text-[var(--site-muted)]"
              >
                {year}
              </h2>
              <ol className="divide-y divide-[var(--site-rule)]">
                {yearPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
                    >
                      <div>
                        <h3 className="text-xl font-medium tracking-[-0.015em] transition group-hover:translate-x-1">
                          {post.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-6 text-[var(--site-muted)]">
                          {post.description}
                        </p>
                      </div>
                      <p className="studio-caption whitespace-nowrap">
                        {formatPostDate(post.date)} · {post.readingMinutes} min
                      </p>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}

export const getStaticProps = (async () => ({
  props: { posts: getAllPosts() },
})) satisfies GetStaticProps<BlogPageProps>;
