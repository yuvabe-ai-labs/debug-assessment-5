import { Clock } from "lucide-react"

interface ReadingTimeBadgeProps {
  minutes: number
}

export function ReadingTimeBadge({ minutes }: ReadingTimeBadgeProps) {
  return (
    <span className="flex items-center gap-1 text-sm text-muted-foreground">
      <Clock className="h-3 w-3" />
      {minutes} min read
    </span>
  )
}
