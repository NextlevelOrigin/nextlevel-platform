export default function Loading() {
  return (
    <div style={{ backgroundColor: "var(--sf-background, #ffffff)" }} className="min-h-[60vh]">
      <div className="mx-auto max-w-6xl animate-pulse px-4 py-8 sm:px-6">
        <div style={{ backgroundColor: "var(--sf-surface, #f5f5f5)", borderColor: "var(--sf-border, #e5e5e5)" }} className="h-64 rounded-2xl border" />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{ backgroundColor: "var(--sf-surface, #f5f5f5)", borderColor: "var(--sf-border, #e5e5e5)" }} className="aspect-[4/5] rounded-xl border" />
          ))}
        </div>
      </div>
    </div>
  );
}
