import { useEffect, useRef, useState } from "react"
import type { FormEvent, KeyboardEvent } from "react"
import { motion } from "motion/react"
import { ArrowRight, Clapperboard, Sparkles } from "lucide-react"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { changeText, changeTextType } from "@/app/features/inputs/inputSlice"
import { cn } from "@/lib/utils"

type Mode = "description" | "emotion"

const MODES: {
  id: Mode
  label: string
  icon: typeof Clapperboard
  placeholder: string
  hint: string
}[] = [
  {
    id: "description",
    label: "Plot description",
    icon: Clapperboard,
    placeholder: "A crew of thieves plans one last job in 1970s New York…",
    hint: "Characters, places and key moments help the most.",
  },
  {
    id: "emotion",
    label: "Mood / emotion",
    icon: Sparkles,
    placeholder: "I want something warm, hopeful and a little nostalgic…",
    hint: "Describe how you want to feel after the credits roll.",
  },
]

const EXAMPLES: Record<Mode, string[]> = {
  description: [
    "mafia movies",
    "a heist gone wrong in 1970s New York",
    "astronauts stranded far from home",
  ],
  emotion: [
    "warm and hopeful",
    "tense and paranoid",
    "nostalgic and bittersweet",
  ],
}

const easeOutExpo = [0.22, 1, 0.36, 1] as const

export default function Input() {
  const { text, textType } = useAppSelector((state) => state.input)
  const dispatch = useAppDispatch()

  const [input, setInput] = useState(text)
  const [mode, setMode] = useState<Mode>(
    textType === "emotion" ? "emotion" : "description",
  )
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Keep the field in sync when the query is cleared from elsewhere (e.g. "New search")
  useEffect(() => {
    setInput(text)
  }, [text])

  const activeMode = MODES.find((item) => item.id === mode) ?? MODES[0]
  const canSubmit = input.trim().length > 0

  const submit = () => {
    const query = input.trim()
    if (!query) return
    dispatch(changeText(query))
    dispatch(changeTextType(mode))
    textareaRef.current?.blur()
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  const selectMode = (next: Mode) => {
    setMode(next)
    // Re-run the current query when the user switches how they search
    if (input.trim()) {
      dispatch(changeTextType(next))
      dispatch(changeText(input.trim()))
    }
  }

  const applyExample = (example: string) => {
    setInput(example)
    textareaRef.current?.focus()
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
      className="relative z-10 w-full px-5 pb-6"
    >
      <div className="mx-auto w-full max-w-3xl">
        <form
          onSubmit={handleSubmit}
          className="relative rounded-[1.4rem] border border-white/10 bg-ink-900/80 p-2.5 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-colors duration-300 focus-within:border-gold-300/30 focus-within:shadow-[0_24px_90px_-24px_rgba(239,207,139,0.18)]"
        >
          <div className="flex items-center justify-between gap-3 px-1.5 pt-0.5">
            <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1">
              {MODES.map((item) => {
                const Icon = item.icon
                const isActive = item.id === mode
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectMode(item.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors duration-200 sm:gap-2 sm:px-3.5 sm:text-[12px]",
                      isActive
                        ? "text-ink-950"
                        : "text-paper-dim hover:text-paper",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="search-mode-pill"
                        className="absolute inset-0 rounded-full bg-gold-300"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                      />
                    )}
                    <Icon className="relative z-10 size-3.5" strokeWidth={2} />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                )
              })}
            </div>

            <span className="hidden items-center gap-1.5 pr-2 text-[10px] text-faint sm:flex">
              <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-sans text-[10px] text-paper-dim">
                Enter
              </kbd>
              to search
            </span>
          </div>

          <textarea
            ref={textareaRef}
            rows={2}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={activeMode.placeholder}
            aria-label={activeMode.label}
            className="mt-2 w-full resize-none rounded-lg bg-transparent px-3 py-2 text-base leading-relaxed text-paper placeholder:text-white/25 focus:outline-none sm:text-lg"
          />

          <div className="mt-1 flex items-center justify-between gap-3 border-t border-white/[0.06] px-1.5 pt-3 pb-0.5">
            <p className="hidden max-w-[24rem] text-[11px] leading-relaxed text-faint sm:block">
              {activeMode.hint}
            </p>

            <button
              type="submit"
              disabled={!canSubmit}
              className="group/btn ml-auto flex shrink-0 items-center gap-2 rounded-xl bg-gold-300 px-4 py-2.5 text-[13px] font-semibold text-ink-950 transition-all duration-200 hover:bg-gold-200 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-gold-300 sm:px-5"
            >
              Search
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                strokeWidth={2.25}
              />
            </button>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-[9px] uppercase tracking-[0.2em] text-faint">
          Examples
        </span>
          {EXAMPLES[mode].map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => applyExample(example)}
              className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[11px] text-paper-dim transition-colors duration-200 hover:border-gold-300/35 hover:bg-gold-300/[0.06] hover:text-paper sm:text-xs"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
