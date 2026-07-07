interface WordCountBadgeProps {
  count: number
}

export function WordCountBadge({ count }: WordCountBadgeProps) {
  return (
    <span className="text-sm text-muted-foreground">
      {count} {count === 1 ? "word" : "words"}
    </span>
  )
}
