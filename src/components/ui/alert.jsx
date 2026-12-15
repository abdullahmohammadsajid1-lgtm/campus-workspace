import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva("relative w-full rounded-md border px-4 py-3 text-sm", {
  variants: {
    variant: {
      default: "bg-accent text-accent-foreground border-primary/20",
      destructive: "bg-destructive/10 text-destructive border-destructive/30",
      success: "bg-success/10 text-success border-success/30",
    },
  },
  defaultVariants: { variant: "default" },
});

const Alert = ({ className, variant, ...p }) => <div role="alert" className={cn(alertVariants({ variant }), className)} {...p} />;
const AlertTitle = ({ className, ...p }) => <p className={cn("font-semibold leading-tight", className)} {...p} />;
const AlertDescription = ({ className, ...p }) => <div className={cn("mt-1 leading-relaxed", className)} {...p} />;

export { Alert, AlertTitle, AlertDescription };
