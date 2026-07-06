// Simplified env — external service vars stripped, no runtime validation.
export const env = {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3005",
}
