import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mx-auto mt-3 max-w-prose text-muted-foreground">The page you opened does not exist or has moved.</p>
      <Button asChild className="mt-6"><Link to="/">Back to home</Link></Button>
    </div>
  );
}
