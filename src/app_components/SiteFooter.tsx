export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-ink-950/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-5 py-7 text-[11px] text-faint sm:flex-row">
        <p>
          Semantic film search &middot;{" "}
          <span className="text-paper-dim">1990&ndash;2025</span>
        </p>
        <p>
          Film data from <span className="text-paper-dim">TMDB</span> &middot;
          embeddings by <span className="text-paper-dim">Pinecone</span>
        </p>
      </div>
    </footer>
  )
}
