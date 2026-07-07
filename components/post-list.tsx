"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { usePosts } from "@/hooks/use-posts"
import { PostItem } from "@/components/post-item"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import type { Post } from "@/types/shop"

type StatusFilter = "all" | "published" | "draft"

export function PostList() {
  const router = useRouter()
  const { posts, addPost } = usePosts()
  const [filter, setFilter] = useState<StatusFilter>("all")

  const filtered =
    filter === "all" ? posts : posts.filter((p) => p.status === filter)

  function handleCreate() {
    const newPost: Post = {
      id: `post-${Date.now()}`,
      title: "Untitled Post",
      slug: `untitled-${Date.now()}`,
      content: "",
      excerpt: "",
      status: "draft",
      createdAt: new Date().toISOString(),
      authorId: "user-1",
    }
    addPost(newPost)
    router.push(`/editor/${newPost.id}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={handleCreate}>New Post</Button>
      </div>
      <Tabs value={filter} onValueChange={(v) => setFilter(v as StatusFilter)}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
        </TabsList>
        <TabsContent value={filter}>
          {filtered.length === 0 ? (
            <p className="text-muted-foreground text-sm py-4">No posts found.</p>
          ) : (
            <div className="divide-y divide-border rounded-md border">
              {filtered.map((post) => (
                <PostItem key={post.id} post={post} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
