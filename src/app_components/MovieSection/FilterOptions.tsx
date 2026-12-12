import type { Dispatch, SetStateAction } from "react"
import { motion } from "motion/react"
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const allGenres: string[] = [
  "All",
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "History",
  "Horror",
  "Music",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Thriller",
  "TV Movie",
  "War",
  "Western",
]

const yearOptions: { value: string; label: string }[] = [
  { value: "2021-2025", label: "2021 – 2025" },
  { value: "2016-2020", label: "2016 – 2020" },
  { value: "2011-2015", label: "2011 – 2015" },
  { value: "2006-2010", label: "2006 – 2010" },
  { value: "2001-2005", label: "2001 – 2005" },
  { value: "1996-2000", label: "1996 – 2000" },
  { value: "1990-1995", label: "1990 – 1995" },
]

const showOnlyOptions: { value: string; label: string }[] = [
  { value: "10", label: "10 films" },
  { value: "30", label: "30 films" },
  { value: "50", label: "50 films" },
  { value: "75", label: "75 films" },
  { value: "100", label: "All results" },
]

export type MovieFilters = {
  genre: string
  year: string
  title: string
  showOnly: string
}

export const defaultFilters: MovieFilters = {
  genre: "",
  year: "",
  title: "",
  showOnly: "100",
}

type FilterOptionsProps = {
  filters: MovieFilters
  setFilters: Dispatch<SetStateAction<MovieFilters>>
}

const triggerClass =
  "h-10 w-full min-w-0 gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-[13px] text-paper shadow-none transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.05] focus-visible:border-gold-300/40 focus-visible:ring-0 data-[placeholder]:text-paper-dim/70 [&_svg]:text-paper-dim/60"

const contentClass =
  "max-h-[18rem] rounded-xl border border-white/10 bg-ink-800 p-1 text-paper shadow-2xl shadow-black/60"

const itemClass =
  "cursor-pointer rounded-lg px-2.5 py-2 text-[13px] text-paper-dim focus:bg-gold-300/10 focus:text-paper data-[highlighted]:bg-gold-300/10 data-[highlighted]:text-paper"

export default function FilterOptions({
  setFilters,
  filters,
}: FilterOptionsProps) {
  const update = (patch: Partial<MovieFilters>) => {
    setFilters((current) => ({ ...current, ...patch }))
  }

  const hasActiveFilters = Boolean(
    filters.genre || filters.year || filters.title.trim(),
  )

  const yearLabel = yearOptions.find((option) => option.value === filters.year)
    ?.label
  const limitLabel = showOnlyOptions.find(
    (option) => option.value === filters.showOnly,
  )?.label

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-2.5 backdrop-blur-sm sm:p-3"
    >
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="hidden shrink-0 items-center gap-2 pr-2 pl-1 text-[9px] uppercase tracking-[0.2em] text-faint lg:flex">
          <SlidersHorizontal className="size-3.5" strokeWidth={1.75} />
          Refine
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-1">
          <div className="min-w-0 sm:flex-1">
            <Select
              value={filters.genre || undefined}
              onValueChange={(value) =>
                update({ genre: value === "All" ? "" : value })
              }
            >
              <SelectTrigger className={triggerClass} aria-label="Filter by genre">
                <SelectValue placeholder="All genres">
                  {filters.genre || "All genres"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className={contentClass}>
                {allGenres.map((genre) => (
                  <SelectItem
                    key={genre}
                    value={genre}
                    className={itemClass}
                  >
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="min-w-0 sm:flex-1">
            <Select
              value={filters.year || undefined}
              onValueChange={(value) =>
                update({ year: value === "All" ? "" : value })
              }
            >
              <SelectTrigger className={triggerClass} aria-label="Filter by era">
                <SelectValue placeholder="Any era">
                  {yearLabel ?? "Any era"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className={contentClass}>
                <SelectItem value="All" className={itemClass}>
                  Any era
                </SelectItem>
                {yearOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className={itemClass}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="col-span-2 min-w-0 sm:flex-1">
            <Select
              value={filters.showOnly}
              onValueChange={(value) => update({ showOnly: value })}
            >
              <SelectTrigger className={triggerClass} aria-label="Number of results">
                <SelectValue placeholder="All results">
                  {limitLabel ?? "All results"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className={contentClass}>
                {showOnlyOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className={itemClass}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="relative min-w-0 sm:flex-1 lg:w-60 lg:flex-none">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-paper-dim/50"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={filters.title}
            onChange={(event) => update({ title: event.target.value })}
            placeholder="Title includes…"
            aria-label="Filter by title"
            className="h-10 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pr-8 pl-9 text-[13px] text-paper transition-colors duration-200 placeholder:text-paper-dim/60 hover:border-white/20 focus:border-gold-300/40 focus:bg-white/[0.05] focus:outline-none"
          />
          {filters.title && (
            <button
              type="button"
              onClick={() => update({ title: "" })}
              aria-label="Clear title filter"
              className="absolute top-1/2 right-2 flex size-5 -translate-y-1/2 items-center justify-center rounded-full text-paper-dim/70 transition hover:bg-white/10 hover:text-paper"
            >
              <X className="size-3" strokeWidth={2} />
            </button>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => setFilters(defaultFilters)}
            className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/[0.08] px-3 text-[12px] font-medium text-paper-dim transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-paper"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.75} />
            Reset
          </button>
        )}
      </div>
    </motion.div>
  )
}
