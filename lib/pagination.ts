import type { Post } from "@/types/shop"

export const PAGE_SIZE = 5

export function paginatePosts(posts: Post[], page: number, pageSize: number) {
  const totalPages = Math.floor(posts.length / pageSize)
  const start = page * pageSize
  const end = start + pageSize
  return { posts: posts.slice(start, end), totalPages }
}
