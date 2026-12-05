import { useState } from "react"
import { BookOpen, Clapperboard, Plus } from "lucide-react"
import InputGuide from "./Menu/InputGuide"
import AddMovie from "./Menu/AddMovie"

export default function SiteHeader() {
  const [isInputGuideOpen, setIsInputGuideOpen] = useState(false)
  const [isAddMovieOpen, setIsAddMovieOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl border border-gold-300/25 bg-gold-300/10 text-gold-300 transition-colors duration-300 group-hover:border-gold-300/40 group-hover:bg-gold-300/15">
              <Clapperboard className="size-[18px]" strokeWidth={1.75} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-tight text-paper">
                Movie Matcher
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.24em] text-faint">
                Plot &amp; mood search
              </span>
            </span>
          </a>

          <nav className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsInputGuideOpen(true)}
              className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-medium text-paper-dim transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-paper"
            >
              <BookOpen className="size-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Input guide</span>
            </button>
            <button
              type="button"
              onClick={() => setIsAddMovieOpen(true)}
              className="flex items-center gap-2 rounded-full bg-paper px-3.5 py-2 text-xs font-semibold text-ink-950 transition-colors duration-200 hover:bg-gold-200"
            >
              <Plus className="size-3.5" strokeWidth={2} />
              Add a film
            </button>
          </nav>
        </div>
      </header>

      <InputGuide
        isOpen={isInputGuideOpen}
        onClose={() => setIsInputGuideOpen(false)}
      />
      <AddMovie
        isOpen={isAddMovieOpen}
        onClose={() => setIsAddMovieOpen(false)}
      />
    </>
  )
}
