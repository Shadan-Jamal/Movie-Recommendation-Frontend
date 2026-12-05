import HeroHeader from "./app_components/HeroHeader.tsx"
import Input from "./app_components/Input.tsx"
import MovieCardSection from "./app_components/MovieSection/MovieCardSection.tsx"
import SiteHeader from "./app_components/SiteHeader.tsx"
import SiteFooter from "./app_components/SiteFooter.tsx"
import { Toaster } from "./components/ui/sonner.tsx"

export default function App() {
  return (
    <div
      id="top"
      className="grain relative flex min-h-dvh flex-col overflow-x-hidden bg-ink-950 text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(80%_60%_at_50%_-10%,rgba(239,207,139,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:88px_100%] [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
      />

      <SiteHeader />

      <main className="relative z-10 flex w-full flex-1 flex-col items-center">
        <HeroHeader />
        <Input />
        <MovieCardSection />
      </main>

      <SiteFooter />

      <Toaster theme="dark" position="bottom-right" richColors closeButton />
    </div>
  )
}
