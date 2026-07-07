"use client"

import { useState } from "react"
import type EditorJS from "@editorjs/editorjs"

export function useEditorWordCount(editorRef: React.RefObject<EditorJS | null>, triggerCount: number) {
  const [wordCount, setWordCount] = useState(0)
  return wordCount
}
