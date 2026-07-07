import type { Post } from "@/types/shop"

export const PAGE_SIZE = 5

export function paginatePosts(posts: Post[], page: number, pageSize: number) {
  const totalPages = Math.ceil(posts.length / pageSize)
  const start = (page - 1) * pageSize
  const pagePosts = posts.slice(start, start + pageSize)
  return { posts: pagePosts, totalPages }
}
