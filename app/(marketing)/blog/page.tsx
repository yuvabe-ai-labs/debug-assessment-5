"use client"

import { useState } from "react"
import Link from "next/link"
import { MOCK_POSTS } from "@/data/posts"
import { paginatePosts, PAGE_SIZE } from "@/lib/pagination"
import { BlogPagination } from "@/components/blog-pagination"
import { ReadingTimeBadge } from "@/components/reading-time-badge"
import { getReadingTime } from "@/lib/reading-time"
import { formatDate } from "@/lib/utils"

const publishedPosts = MOCK_POSTS.filter((p) => p.status === "published").sort(
  (a, b) => b.createdAt.localeCompare(a.createdAt)
)

export default function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const { posts, totalPages } = paginatePosts(publishedPosts, currentPage, PAGE_SIZE)

  return (
    <div className="container max-w-4xl py-6 lg:py-10">
      <div className="flex flex-col items-start gap-4 md:flex-row md:justify-between md:gap-8">
        <div className="flex-1 space-y-4">
          <h1 className="inline-block font-heading text-4xl tracking-tight lg:text-5xl">
            Blog
          </h1>
          <p className="text-xl text-muted-foreground">
            Articles on software development and engineering.
          </p>
        </div>
      </div>
      <hr className="my-8" />
      {posts.length === 0 ? (
        <p className="text-muted-foreground">No posts on this page.</p>
      ) : (
        <div className="grid gap-10">
          {posts.map((post) => (
            <article key={post.id} className="group relative flex flex-col space-y-2">
              <h2 className="text-2xl font-extrabold">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="text-muted-foreground">{post.excerpt}</p>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  {formatDate(post.createdAt)}
                </span>
                <ReadingTimeBadge minutes={getReadingTime(post.content)} />
              </div>
            </article>
          ))}
        </div>
      )}
      <BlogPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}
