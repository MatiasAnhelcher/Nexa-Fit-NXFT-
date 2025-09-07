import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { ProgressDashboard } from "@/components/analytics/progress-dashboard"

export default async function ProgressPage() {
  const supabase = createServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <ProgressDashboard userId={user.id} />
    </div>
  )
}
