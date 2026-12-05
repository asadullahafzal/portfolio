// Small pill for projects that are still being built
export default function InProgressBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 align-middle font-sans text-xs font-medium tracking-normal text-primary-soft">
      <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-primary-soft" />
      In progress
    </span>
  );
}
