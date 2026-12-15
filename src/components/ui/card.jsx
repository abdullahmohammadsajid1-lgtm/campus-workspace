import { cn } from "@/lib/utils";

const Card = ({ className, ...p }) => <div className={cn("rounded-xl border bg-card text-card-foreground shadow-sm", className)} {...p} />;
const CardHeader = ({ className, ...p }) => <div className={cn("flex flex-col gap-1.5 p-5", className)} {...p} />;
const CardTitle = ({ className, ...p }) => <h3 className={cn("font-semibold leading-tight", className)} {...p} />;
const CardDescription = ({ className, ...p }) => <p className={cn("text-sm text-muted-foreground", className)} {...p} />;
const CardContent = ({ className, ...p }) => <div className={cn("p-5 pt-0", className)} {...p} />;
const CardFooter = ({ className, ...p }) => <div className={cn("flex items-center p-5 pt-0", className)} {...p} />;

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
