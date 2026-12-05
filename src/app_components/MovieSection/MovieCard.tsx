import { motion } from "motion/react"
import { ArrowUpRight, Film, Star } from "lucide-react"
import type { Movie } from "@/types/movies_types"

type MovieCardProps = Movie & { idx?: number }

export default function MovieCard({ idx = 0, ...movie }: MovieCardProps) {
  const genres = Array.isArray(movie.genres)
    ? movie.genres.filter(Boolean)
    : []
  const hasPoster = Boolean(movie.image_url)
  const meta = [movie.year, movie.duration].filter(Boolean)
  const hasRating = Boolean(movie.rating) && movie.rating !== "N/A"
  const hasMpa = Boolean(movie.mpa) && movie.mpa !== "N/A"

  return (
    <motion.a
      href={movie.movie_link}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(idx * 0.035, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group block rounded-2xl outline-none"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-850 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.9)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-gold-300/35 group-hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,1)] group-focus-visible:border-gold-300/60 group-focus-visible:ring-2 group-focus-visible:ring-gold-300/40">
        {hasPoster ? (
          <img
            src={movie.image_url}
            alt={`${movie.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(120%_100%_at_50%_0%,#24242d_0%,#0d0d12_78%)] px-4 text-center">
            <Film className="size-6 text-white/15" strokeWidth={1.5} />
            <p className="font-display text-xl leading-tight text-white/30">
              {movie.title}
            </p>
          </div>
        )}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          {hasRating ? (
            <span className="flex items-center gap-1 rounded-full bg-ink-950/75 px-2 py-1 text-[10px] font-semibold text-gold-200 backdrop-blur-md">
              <Star className="size-2.5 fill-gold-300 text-gold-300" />
              {movie.rating}
            </span>
          ) : (
            <span />
          )}
          {hasMpa && (
            <span className="rounded-md border border-white/15 bg-ink-950/60 px-1.5 py-1 text-[9px] font-semibold tracking-wide text-paper/80 backdrop-blur-md">
              {movie.mpa}
            </span>
          )}
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink-950/90 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex translate-y-2 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-paper backdrop-blur-md transition-transform duration-300 group-hover:translate-y-0">
            View on IMDb
            <ArrowUpRight className="size-3" strokeWidth={2} />
          </span>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <h3 className="truncate text-[13px] font-medium text-paper transition-colors duration-200 group-hover:text-gold-200">
          {movie.title}
        </h3>
        <p className="mt-1 text-[11px] text-faint">
          {meta.length > 0 ? meta.join(" · ") : "Runtime unknown"}
        </p>
        {genres.length > 0 && (
          <p className="mt-0.5 truncate text-[11px] text-faint/80">
            {genres.slice(0, 3).join(" · ")}
          </p>
        )}
      </div>
    </motion.a>
  )
}
