import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { BookOpen, Check } from "lucide-react"

interface InputGuideProps {
  isOpen: boolean
  onClose: () => void
}

const plotTips = [
  "Sketch the plot: setup, characters, the twist.",
  "Name places, jobs, objects and time periods.",
  "Mention a memorable scene or line of dialogue.",
]

const moodTips = [
  "Describe the feeling you want, not a genre.",
  "Try \"hopeful but bittersweet\" or \"tense and paranoid\".",
  "Add context — a rainy Sunday, a first date, a long flight.",
]

const InputGuide = ({ isOpen, onClose }: InputGuideProps) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-md gap-5 rounded-2xl border border-white/10 bg-ink-900 p-6 font-sans text-paper shadow-2xl shadow-black/60">
        <AlertDialogHeader className="gap-3 text-left">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gold-300/10 text-gold-300">
            <BookOpen className="size-4" strokeWidth={1.75} />
          </span>
          <AlertDialogTitle className="font-display text-2xl font-normal text-paper">
            Getting better matches
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm leading-relaxed text-paper-dim">
            The search reads meaning, not exact titles. A few details go a
            long way.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-3">
          <section className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <h3 className="text-[10px] font-medium uppercase tracking-[0.18em] text-gold-300/80">
              Plot description
            </h3>
            <ul className="mt-3 space-y-2">
              {plotTips.map((tip) => (
                <li
                  key={tip}
                  className="flex gap-2.5 text-xs leading-relaxed text-paper-dim"
                >
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-gold-300/70"
                    strokeWidth={2.5}
                  />
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <h3 className="text-[10px] font-medium uppercase tracking-[0.18em] text-gold-300/80">
              Mood / emotion
            </h3>
            <ul className="mt-3 space-y-2">
              {moodTips.map((tip) => (
                <li
                  key={tip}
                  className="flex gap-2.5 text-xs leading-relaxed text-paper-dim"
                >
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-gold-300/70"
                    strokeWidth={2.5}
                  />
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={onClose}
            className="h-10 rounded-xl border-0 bg-gold-300 px-4 text-sm font-semibold text-ink-950 hover:bg-gold-200 hover:text-ink-950"
          >
            Got it
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default InputGuide
