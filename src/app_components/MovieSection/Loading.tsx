import { Loader2 } from "lucide-react"

const Loading = () => {
  return (
    <div>
      <div className="flex items-center gap-2.5 text-xs text-paper-dim">
        <Loader2 className="size-3.5 animate-spin text-gold-300" strokeWidth={2} />
        Searching the collection&hellip;
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="aspect-[2/3] w-full rounded-2xl border border-white/[0.05] bg-white/[0.035]" />
            <div className="mt-3 h-2.5 w-3/4 rounded-full bg-white/[0.06]" />
            <div className="mt-2 h-2.5 w-1/2 rounded-full bg-white/[0.04]" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loading
