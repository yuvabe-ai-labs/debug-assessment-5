import { Badge } from "@/components/ui/badge"

interface PostStatusBadgeProps {
  isPublished?: boolean
}

export function PostStatusBadge({ isPublished }: PostStatusBadgeProps) {
  const variant = isPublished ? "default" : "outline"
  const label = isPublished ? "Published" : "Draft"
  return <Badge variant={variant}>{label}</Badge>
}
