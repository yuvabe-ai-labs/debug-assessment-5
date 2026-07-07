import { MOCK_USER } from "@/data/users"
import type { User } from "@/types/shop"

export interface Session {
  user: User
}

export async function getSession(): Promise<Session> {
  return { user: MOCK_USER }
}

export function useSession() {
  return { data: { user: MOCK_USER }, status: "authenticated" as const }
}
