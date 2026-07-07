"use client"

import { useState, useCallback } from "react"
import { MOCK_POSTS } from "@/data/posts"
import type { Post } from "@/types/shop"

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS)

  const addPost = useCallback((post: Post) => {
    setPosts((prev) => [...prev, post])
  }, [])

  const updatePost = useCallback((id: string, updates: Partial<Post>) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    )
  }, [])

  return { posts, addPost, updatePost }
}
