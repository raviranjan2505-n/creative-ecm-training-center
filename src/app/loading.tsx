export default function Loading() {
  return (
    <div className="container-page py-24">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-surface-tint border-t-orange" />
        <p className="text-sm text-muted">Loading...</p>
      </div>
    </div>
  );
}
