import { redirect } from "next/navigation"
import { getSession } from "@/lib/session"
import { DashboardHeader } from "@/components/header"
import { DashboardShell } from "@/components/shell"
import { PostList } from "@/components/post-list"

export const metadata = {
  title: "Dashboard",
}

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) redirect("/login")

  return (
    <DashboardShell>
      <DashboardHeader heading="Posts" text="Create and manage posts." />
      <PostList />
    </DashboardShell>
  )
}
