export function HomePage() {
  return (
    <main className="flex-1 p-6">
      <h1 className="text-xl font-bold text-fg-primary">Live Channels</h1>
      <p className="mt-1 text-sm text-fg-secondary">
        Recommended streams on Rust Live
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="aspect-video rounded-card border border-border-subtle bg-bg-surface p-4"
          >
            <span className="rounded-badge bg-border-danger px-2 py-0.5 text-xs font-bold text-white">
              LIVE
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
