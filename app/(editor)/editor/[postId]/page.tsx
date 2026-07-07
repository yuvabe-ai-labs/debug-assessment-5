import { notFound } from "next/navigation"

import { Editor } from "@/components/editor"

// TODO: replace with real session + data layer (Tasks 3-4)
const user = { id: "user-1", name: "Alex" }

async function getPostForUser(postId: string, userId: string) {
  // Stub: Tasks 3-4 will wire this to real data
  return {
    id: postId,
    title: "",
    content: null,
    published: false,
  }
}

interface EditorPageProps {
  params: { postId: string }
}

export default async function EditorPage({ params }: EditorPageProps) {
  const post = await getPostForUser(params.postId, user.id)

  if (!post) {
    notFound()
  }

  return (
    <Editor
      post={{
        id: post.id,
        title: post.title,
        content: post.content,
        published: post.published,
      }}
    />
  )
}
