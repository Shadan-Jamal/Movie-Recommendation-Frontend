import { useState } from "react"
import type { FormEvent } from "react"
import { Plus } from "lucide-react"
import { apiUrl } from "@/config/config"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface AddMovieProps {
  isOpen: boolean
  onClose: () => void
}

const AddMovie = ({ isOpen, onClose }: AddMovieProps) => {
  const [imdbId, setImdbId] = useState("")

  const handleImdbSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!imdbId.trim()) return

    const createMovie = async (): Promise<{ name: string }> => {
      const response = await fetch(apiUrl("movie"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imdbId: imdbId.trim() }),
      })

      if (response.status === 409) {
        throw new Error("That film is already in the collection")
      }
      if (response.status === 404) {
        throw new Error("That IMDb ID doesn't match a movie")
      }
      if (!response.ok) {
        let detail = ""
        try {
          const contentType = response.headers.get("content-type") ?? ""
          if (contentType.includes("application/json")) {
            const body = await response.json()
            detail =
              typeof body === "string" ? body : (body?.error ?? body?.message ?? "")
          } else {
            detail = (await response.text()).slice(0, 200)
          }
        } catch {
          detail = ""
        }
        throw new Error(detail || "Something went wrong. Please try again.")
      }

      setImdbId("")
      onClose()
      return { name: "Film added to the collection" }
    }

    toast.promise(createMovie(), {
      loading: "Adding film…",
      success: (data) => data.name,
      error: (error) =>
        error instanceof Error ? error.message : "Something went wrong",
    })
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-md gap-5 rounded-2xl border border-white/10 bg-ink-900 p-6 font-sans text-paper shadow-2xl shadow-black/60">
        <AlertDialogHeader className="gap-3 text-left">
          <span className="flex size-9 items-center justify-center rounded-xl bg-gold-300/10 text-gold-300">
            <Plus className="size-4" strokeWidth={2} />
          </span>
          <AlertDialogTitle className="font-display text-2xl font-normal text-paper">
            Add a film
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm leading-relaxed text-paper-dim">
            Paste an IMDb title ID to fetch its details and add it to the
            searchable collection.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <form onSubmit={handleImdbSubmit} className="space-y-4">
          <label className="block">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-faint">
              IMDb ID
            </span>
            <input
              value={imdbId}
              onChange={(event) => setImdbId(event.target.value)}
              placeholder="tt0111161"
              autoComplete="off"
              spellCheck={false}
              className="mt-2 h-11 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 text-sm text-paper transition-colors duration-200 placeholder:text-paper-dim/50 hover:border-white/20 focus:border-gold-300/40 focus:bg-white/[0.05] focus:outline-none"
            />
            <span className="mt-2 block text-[11px] leading-relaxed text-faint">
              Find it in the film&rsquo;s IMDb URL, e.g.
              imdb.com/title/
              <span className="text-paper-dim">tt0111161</span>
            </span>
          </label>

          <AlertDialogFooter className="gap-2 pt-1">
            <AlertDialogCancel
              onClick={onClose}
              className="h-10 rounded-xl border border-white/10 bg-transparent px-4 text-sm text-paper-dim hover:bg-white/[0.05] hover:text-paper"
            >
              Cancel
            </AlertDialogCancel>

            <button
              type="submit"
              disabled={!imdbId.trim()}
              className="h-10 rounded-xl bg-gold-300 px-4 text-sm font-semibold text-ink-950 transition-colors duration-200 hover:bg-gold-200 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-gold-300"
            >
              Add film
            </button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default AddMovie
