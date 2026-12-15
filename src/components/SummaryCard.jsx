import { Card, CardContent } from "@/components/ui/card";

export default function SummaryCard({ icon: Icon, label, value, hint }) {
  return (
    <Card>
      <CardContent className="flex items-start gap-4 p-5">
        <span className="rounded-md bg-accent p-2 text-accent-foreground">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="truncate text-2xl font-semibold">{value}</p>
          {hint && <p className="truncate text-sm text-muted-foreground">{hint}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
