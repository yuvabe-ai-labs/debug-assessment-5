import Link from "next/link"

import { formatDate } from "@/lib/utils"
import { PostStatusBadge } from "@/components/post-status-badge"
import { Skeleton } from "@/components/ui/skeleton"
import type { Post } from "@/types/shop"

interface PostItemProps {
  post: Post
}

export function PostItem({ post }: PostItemProps) {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="grid gap-1">
        <Link
          href={`/editor/${post.id}`}
          className="font-semibold hover:underline"
        >
          {post.title}
        </Link>
        <div className="flex items-center gap-2">
          <PostStatusBadge status={post.status} />
          <span className="text-sm text-muted-foreground">
            {formatDate(post.createdAt)}
          </span>
        </div>
      </div>
    </div>
  )
}

PostItem.Skeleton = function PostItemSkeleton() {
  return (
    <div className="p-4">
      <div className="space-y-3">
        <Skeleton className="h-5 w-2/5" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  )
}
