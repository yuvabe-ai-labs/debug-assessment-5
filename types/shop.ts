export interface Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  status: "published" | "draft"
  createdAt: string
  authorId: string
}

export interface User {
  id: string
  name: string
  email: string
  image?: string
  bio?: string
}
