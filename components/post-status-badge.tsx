import { Badge } from "@/components/ui/badge"

interface PostStatusBadgeProps {
  status: string
}

export function PostStatusBadge({ status }: PostStatusBadgeProps) {
  const isPublished = status === "published"
  const variant = isPublished ? "default" : "outline"
  const label = isPublished ? "Published" : "Draft"
  return <Badge variant={variant}>{label}</Badge>
}
