"use client"

import { useEffect, useState } from "react"
import type EditorJS from "@editorjs/editorjs"

export function useEditorWordCount(editorRef: React.RefObject<EditorJS | null>, triggerCount: number) {
  const [wordCount, setWordCount] = useState(0)

  useEffect(() => {
    if (!editorRef.current) return
    editorRef.current.save().then((outputData) => {
      const text = outputData.blocks
        .map((block) => block.data?.text ?? "")
        .join(" ")
        .trim()
      setWordCount(text === "" ? 0 : text.split(/\s+/).length)
    })
  }, [triggerCount])

  return wordCount
}
