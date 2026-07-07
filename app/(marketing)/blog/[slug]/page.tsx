import { notFound } from "next/navigation"
import { MOCK_POSTS } from "@/data/posts"
import { ReadingTimeBadge } from "@/components/reading-time-badge"
import { getReadingTime } from "@/lib/reading-time"
import { formatDate } from "@/lib/utils"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = MOCK_POSTS.find((p) => p.slug === slug && p.status === "published")

  if (!post) notFound()

  return (
    <article className="container max-w-3xl py-6 lg:py-10">
      <div className="space-y-4 mb-8">
        <h1 className="inline-block font-heading text-4xl leading-tight lg:text-5xl">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 text-muted-foreground">
          <span>{formatDate(post.createdAt)}</span>
          <ReadingTimeBadge minutes={getReadingTime(post.content)} />
        </div>
      </div>
      <hr className="my-4" />
      <div
        className="prose prose-neutral dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  )
}

export function generateStaticParams() {
  return MOCK_POSTS.filter((p) => p.status === "published").map((p) => ({
    slug: p.slug,
  }))
}
