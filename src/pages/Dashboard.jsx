import { Link } from "react-router-dom";
import { CalendarClock, FileText, NotebookPen } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/components/NoteItem";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const thisWeek = notes.filter((n) => (n.createdAt?.toMillis?.() ?? Date.now()) >= weekAgo).length;
  const name = user.email.split("@")[0];

  return (
    <>
      <PageHeading title={`Welcome, ${name}`} subtitle="Here is a quick look at your notes.">
        <Button asChild><Link to="/notes">Go to My Notes</Link></Button>
      </PageHeading>

      {error && <Alert variant="destructive" className="mb-6"><AlertDescription className="mt-0">{error}</AlertDescription></Alert>}

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard icon={FileText} label="Total notes" value={loading ? "…" : notes.length} />
        <SummaryCard icon={CalendarClock} label="Added this week" value={loading ? "…" : thisWeek} />
        <SummaryCard icon={NotebookPen} label="Latest note" value={loading ? "…" : notes[0]?.title ?? "None yet"} hint={notes[0] && formatDate(notes[0].createdAt)} />
      </div>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Recent notes</h2>
      {!loading && notes.length === 0 ? (
        <Card><CardContent className="p-6 text-muted-foreground">
          You have no notes yet. <Link to="/notes" className="font-medium text-primary underline underline-offset-4">Write your first note.</Link>
        </CardContent></Card>
      ) : (
        <ul className="space-y-3">
          {notes.slice(0, 3).map((n) => (
            <li key={n.id}>
              <Card><CardContent className="p-4">
                <p className="font-medium">{n.title}</p>
                <p className="line-clamp-2 max-w-prose text-sm text-muted-foreground">{n.content}</p>
              </CardContent></Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
