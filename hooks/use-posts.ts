"use client"

import { useState, useCallback } from "react"
import { MOCK_POSTS } from "@/data/posts"
import type { Post } from "@/types/shop"

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>(
    [...MOCK_POSTS].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  )

  const addPost = useCallback((post: Post) => {
    setPosts((prev) =>
      [post, ...prev].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    )
  }, [])

  const updatePost = useCallback((id: string, updates: Partial<Post>) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }, [])

  return { posts, addPost, updatePost }
}
