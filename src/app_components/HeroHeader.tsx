import { AnimatePresence, motion } from "motion/react"
import { useAppSelector } from "@/app/hooks"

const easeOutExpo = [0.22, 1, 0.36, 1] as const

export default function HeroHeader() {
  const { text } = useAppSelector((state) => state.input)

  return (
    <AnimatePresence initial={false}>
      {text.length === 0 && (
        <motion.section
          key="hero"
          initial={false}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="w-full overflow-hidden"
        >
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 pt-14 pb-5 text-center sm:pt-20 sm:pb-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOutExpo }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-300/20 bg-gold-300/[0.05] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-200"
            >
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-300 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-gold-300" />
              </span>
              Semantic film search
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: easeOutExpo }}
              className="mt-6 font-display text-[2.6rem] leading-[0.95] tracking-[-0.01em] text-balance text-paper sm:text-6xl md:text-[4.25rem]"
            >
              Find the film
              <br className="hidden sm:block" />{" "}
              <em className="italic text-gold-300">you can&rsquo;t name.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: easeOutExpo }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-paper-dim text-balance sm:text-base"
            >
              Describe the plot you half-remember, or the mood you&rsquo;re
              chasing. Results are ranked by meaning, not just keywords.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-4 flex items-center gap-2 text-[11px] text-faint"
            >
              <span className="h-px w-6 bg-white/10" />
              Films from 1990 to 2025
              <span className="h-px w-6 bg-white/10" />
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
