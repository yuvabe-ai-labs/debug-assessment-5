"use client"

import { useParams } from "next/navigation"
import { useRef, useState } from "react"
import type EditorJS from "@editorjs/editorjs"
import { MOCK_POSTS } from "@/data/posts"
import { Editor } from "@/components/editor"
import { useEditorWordCount } from "@/hooks/use-editor-word-count"
import { WordCountBadge } from "@/components/word-count-badge"

export default function EditorPage() {
  const params = useParams()
  const postId = params.postId as string
  const mockPost = MOCK_POSTS.find((p) => p.id === postId) ?? MOCK_POSTS[0]

  // Adapt mock post shape to what Editor expects
  const post = {
    id: mockPost.id,
    title: mockPost.title,
    content: mockPost.content,
    published: mockPost.status === "published",
  }

  const editorRef = useRef<EditorJS | null>(null)
  const [triggerCount, setTriggerCount] = useState(0)
  const wordCount = useEditorWordCount(editorRef, triggerCount)

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex items-center justify-end border-b px-4 py-2">
        <WordCountBadge count={wordCount} />
      </div>
      <div className="flex-1">
        <Editor
          post={post}
          editorRef={editorRef}
          onContentChange={() => setTriggerCount((c) => c + 1)}
        />
      </div>
    </div>
  )
}
