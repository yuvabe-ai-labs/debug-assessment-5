// Stub for table of contents — used by toc.tsx component (not wired to core pages)
export interface TableOfContents {
  items?: TocEntry[]
}

export interface TocEntry {
  title: string
  url: string
  items?: TocEntry[]
}
