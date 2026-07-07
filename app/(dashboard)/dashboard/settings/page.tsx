"use client"

import { useState } from "react"
import { MOCK_USER } from "@/data/users"
import { DashboardHeader } from "@/components/header"
import { DashboardShell } from "@/components/shell"
import { UserNameForm } from "@/components/user-name-form"
import type { User } from "@/types/shop"

export default function SettingsPage() {
  const [user, setUser] = useState<User>(MOCK_USER)

  function handleSave(values: { name: string; bio?: string }) {
    setUser((prev) => ({ ...prev, ...values }))
  }

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Settings"
        text="Manage account and website settings."
      />
      <div className="grid gap-10">
        <UserNameForm user={user} onSave={handleSave} />
      </div>
    </DashboardShell>
  )
}
