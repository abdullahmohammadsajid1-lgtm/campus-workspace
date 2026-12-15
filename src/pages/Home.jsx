import { Link } from "react-router-dom";
import { Lock, MailCheck, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const features = [
  { icon: MailCheck, title: "Institutional email only", text: "Sign-in is limited to verified @ac.bd addresses, so only people from your university get in." },
  { icon: Lock, title: "Private by default", text: "Every note belongs to your account. Nobody else can read, edit or delete it." },
  { icon: NotebookPen, title: "Notes that stay", text: "Write once and find it again after a refresh, on your phone or on a lab computer." },
];

export default function Home() {
  const { isMember } = useAuth();
  return (
    <div className="space-y-16">
      <section className="max-w-2xl py-6">
        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          A quiet place for your course notes.
        </h1>
        <p className="mt-5 max-w-prose text-lg text-muted-foreground">
          Campus Workspace gives students a private notebook tied to their university email. Sign in, write, and pick up where you left off.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {isMember ? (
            <Button asChild size="lg"><Link to="/dashboard">Open your dashboard</Link></Button>
          ) : (
            <>
              <Button asChild size="lg"><Link to="/register">Create an account</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/login">Sign in</Link></Button>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Features">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <CardContent className="space-y-2 p-5">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{text}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
