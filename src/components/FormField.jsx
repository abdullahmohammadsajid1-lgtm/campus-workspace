import { Label } from "@/components/ui/label";

// Reusable component: props (label, htmlFor, error) + children (input/select/textarea)
export default function FormField({ label, htmlFor, error, children }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
