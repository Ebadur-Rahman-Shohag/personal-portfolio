import { Outlet } from "react-router"
import { AiAssistantFab } from "@/components/AiAssistantFab"
import { Footer } from "@/components/Footer"
import { Navbar } from "@/components/Navbar"
import { ScrollManager } from "@/components/ScrollManager"

export function RootLayout() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Navbar />
      <main className="w-full pt-16">
        <Outlet />
      </main>
      <Footer />
      <AiAssistantFab />
      <ScrollManager />
    </div>
  )
}
