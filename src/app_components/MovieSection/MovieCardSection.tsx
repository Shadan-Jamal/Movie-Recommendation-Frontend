import { useEffect, useMemo, useState } from "react"
import {
  ArrowRight,
  Film,
  PenLine,
  RotateCcw,
  SearchX,
  Sparkles,
  Wand2,
} from "lucide-react"
import { motion } from "motion/react"
import { toast } from "sonner"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { createMovies } from "@/app/features/movies/movieSlice"
import { changeText, changeTextType } from "@/app/features/inputs/inputSlice"
import { apiUrl } from "@/config/config"
import type { Movie } from "@/types/movies_types"
import MovieCard from "./MovieCard"
import FilterOptions, { defaultFilters } from "./FilterOptions"
import type { MovieFilters } from "./FilterOptions"
import Loading from "./Loading"

class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const loadPoster = async (
  movie: Pick<Movie, "id" | "poster_url">,
): Promise<string> => {
  if (movie.poster_url) return movie.poster_url
  if (!movie.id) return ""
  try {
    const response = await fetch(
      apiUrl(`poster/${encodeURIComponent(movie.id)}`),
    )
    const contentType = response.headers.get("content-type") ?? ""
    if (!response.ok || !contentType.startsWith("image/")) return ""
    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch {
    return ""
  }
}

export default function MovieCardSection() {
  const { text, textType } = useAppSelector((state) => state.input)
  const movies = useAppSelector((state) => state.movies)
  const dispatch = useAppDispatch()

  const [fetching, setFetching] = useState(false)
  const [filters, setFilters] = useState<MovieFilters>(defaultFilters)

  // 1. Fetch recommendations whenever the query or search mode changes
  useEffect(() => {
    if (!text.trim()) return

    let cancelled = false
    setFetching(true)

    const run = async () => {
      try {
        const response = await fetch(apiUrl(textType || "description"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plot: text }),
        })

        if (!response.ok) {
          let detail = ""
          try {
            const contentType = response.headers.get("content-type") ?? ""
            if (contentType.includes("application/json")) {
              const body = await response.json()
              detail =
                typeof body === "string"
                  ? body
                  : (body?.error ?? body?.message ?? "")
            } else {
              detail = (await response.text()).slice(0, 200)
            }
          } catch {
            detail = ""
          }
          throw new ApiError(
            response.status,
            detail || response.statusText || "Request failed",
          )
        }

        const data = await response.json()
        const list: Movie[] = Array.isArray(data) ? data : []

        const withPosters = await Promise.all(
          list.map(async (movie) => ({
            ...movie,
            image_url: await loadPoster(movie),
          })),
        )

        if (cancelled) return

        dispatch(createMovies(withPosters))
        setFilters(defaultFilters)
      } catch (error) {
        if (cancelled) return
        console.error("[search] request failed:", error)

        if (error instanceof ApiError && error.status === 429) {
          toast.error("Too many searches — give it a few seconds.")
        } else if (error instanceof ApiError) {
          toast.error(`Backend error ${error.status}`, {
            description: error.message,
          })
        } else {
          toast.error("Could not reach the backend", {
            description:
              error instanceof Error ? error.message : "Unknown network error",
          })
        }
      } finally {
        if (!cancelled) setFetching(false)
      }
    }

    void run()

    return () => {
      cancelled = true
    }
  }, [text, textType, dispatch])

  // 2. Apply filters locally
  const filteredMovies = useMemo(() => {
    let result = [...movies]
    const { genre, year, title, showOnly } = filters

    if (genre) {
      result = result.filter((movie) =>
        (movie.genres ?? []).some(
          (item) => item.trim().toLowerCase() === genre.toLowerCase(),
        ),
      )
    }

    if (year) {
      const [startRaw, endRaw] = year.split("-")
      const start = Number.parseInt(startRaw ?? "", 10)
      const end = Number.parseInt(endRaw ?? "", 10)
      if (Number.isFinite(start) && Number.isFinite(end)) {
        result = result.filter((movie) => {
          const value = Number.parseInt(movie.year ?? "", 10)
          return Number.isFinite(value) && value >= start && value <= end
        })
      }
    }

    if (title.trim()) {
      const query = title.trim().toLowerCase()
      result = result.filter((movie) =>
        (movie.title ?? "").toLowerCase().includes(query),
      )
    }

    const limit = Number.parseInt(showOnly, 10)
    if (Number.isFinite(limit) && limit < 100) {
      result = result.slice(0, limit)
    }

    return result
  }, [movies, filters])

  const resetSearch = () => {
    dispatch(changeText(""))
    dispatch(changeTextType(""))
    dispatch(createMovies([]))
  }

  const filteredCount = filteredMovies.length
  const isFiltered = filteredCount !== movies.length

  return (
    <section className="w-full px-5 pb-24">
      <div className="mx-auto w-full max-w-6xl">
        {text ? (
          <>
            <div className="mt-2 flex flex-col gap-4 border-b border-white/[0.06] pb-5 sm:mt-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-gold-300/75">
                  <Wand2 className="size-3" strokeWidth={1.75} />
                  Search results
                </p>
                <h2 className="mt-2 line-clamp-2 font-display text-2xl leading-tight break-words text-paper sm:text-3xl md:text-4xl">
                  &ldquo;{text}&rdquo;
                </h2>
                <p className="mt-1.5 text-[11px] text-faint sm:text-xs">
                  {fetching
                    ? "Searching the collection…"
                    : `${filteredCount} ${filteredCount === 1 ? "film" : "films"} found`}
                  {!fetching && isFiltered && movies.length > 0
                    ? ` · ${movies.length} matches before filters`
                    : ""}
                </p>
              </div>

              <button
                type="button"
                onClick={resetSearch}
                className="flex shrink-0 items-center gap-2 self-start rounded-full border border-white/10 px-3.5 py-2 text-[11px] font-medium text-paper-dim transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-paper sm:self-auto"
              >
                <RotateCcw className="size-3.5" strokeWidth={1.75} />
                New search
              </button>
            </div>

            <div className="mt-4 sm:mt-5">
              <FilterOptions filters={filters} setFilters={setFilters} />
            </div>

            <div className="mt-7 sm:mt-9">
              {fetching ? (
                <Loading />
              ) : filteredCount > 0 ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5">
                  {filteredMovies.map((movie, index) => (
                    <MovieCard
                      key={`${movie.id}-${index}`}
                      {...movie}
                      idx={index}
                    />
                  ))}
                </div>
              ) : (
                <NoResults
                  hadMovies={movies.length > 0}
                  onReset={
                    movies.length > 0
                      ? () => setFilters(defaultFilters)
                      : resetSearch
                  }
                />
              )}
            </div>
          </>
        ) : (
          <HowItWorks />
        )}
      </div>
    </section>
  )
}

function NoResults({
  hadMovies,
  onReset,
}: {
  hadMovies: boolean
  onReset: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 py-16 text-center"
    >
      <div className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-paper-dim">
        <SearchX className="size-5" strokeWidth={1.5} />
      </div>
      <h3 className="mt-5 font-display text-2xl text-paper">
        {hadMovies ? "Nothing matches those filters" : "No films found for that"}
      </h3>
      <p className="mt-2 max-w-sm text-xs leading-relaxed text-faint sm:text-sm">
        {hadMovies
          ? "Loosen the genre or era, or clear the filters to see every match."
          : "Try describing the story differently — characters, setting or a memorable scene."}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-2 text-xs font-medium text-gold-200 transition-colors duration-200 hover:border-gold-300/50 hover:bg-gold-300/15"
      >
        {hadMovies ? "Clear filters" : "Start a new search"}
        <ArrowRight className="size-3.5" strokeWidth={2} />
      </button>
    </motion.div>
  )
}

const STEPS = [
  {
    icon: PenLine,
    title: "Describe it",
    copy: "A half-remembered plot, a character, a place — even a single scene is enough.",
  },
  {
    icon: Sparkles,
    title: "Compare by meaning",
    copy: "The description is compared to thousands of film plots, so vague memories still work.",
  },
  {
    icon: Film,
    title: "Open on IMDb",
    copy: "Filter the matches by genre and era, then open a film's IMDb page.",
  },
]

function HowItWorks() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="pt-5"
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
        <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-faint">
          <Sparkles className="size-3" strokeWidth={1.75} />
          How it works
        </p>
        <p className="hidden text-[11px] text-faint sm:block">
          Start with a description above
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {STEPS.map((step, index) => (
          <div
            key={step.title}
            className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/[0.12] hover:bg-white/[0.03]"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl text-gold-300/45">
                0{index + 1}
              </span>
              <step.icon
                className="size-4 text-paper-dim/50 transition-colors duration-300 group-hover:text-gold-300/70"
                strokeWidth={1.5}
              />
            </div>
            <h3 className="mt-5 text-sm font-medium text-paper">
              {step.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-faint">
              {step.copy}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
