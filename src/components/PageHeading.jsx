// Reusable page heading. `children` is an optional slot for an action (e.g. a button).
export default function PageHeading({ title, subtitle, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 max-w-prose text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
