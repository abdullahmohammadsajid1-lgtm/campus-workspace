import { useEffect, useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageHeading from "@/components/PageHeading";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import { createNote, removeNote, updateNote } from "@/lib/notesApi";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const [feedback, setFeedback] = useState(null); // { type, text }

  useEffect(() => {
    if (!feedback) return;
    const t = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(t);
  }, [feedback]);

  // Each handler returns true on success so the form knows whether to reset or close.
  const run = (action, okText, failText) => async (...args) => {
    try {
      await action(...args);
      setFeedback({ type: "success", text: okText });
      return true;
    } catch {
      setFeedback({ type: "destructive", text: failText });
      return false;
    }
  };

  const add = run((v) => createNote(user.uid, v), "Note added.", "Could not add the note. Try again.");
  const update = run((id, v) => updateNote(id, v), "Changes saved.", "Could not save your changes. Try again.");
  const remove = run((id) => removeNote(id), "Note deleted.", "Could not delete the note. Try again.");

  return (
    <>
      <PageHeading title="My Notes" subtitle="Only you can see these notes." />

      <div aria-live="polite" className="mb-4 min-h-12">
        {feedback && <Alert variant={feedback.type}><AlertDescription className="mt-0">{feedback.text}</AlertDescription></Alert>}
        {error && <Alert variant="destructive"><AlertDescription className="mt-0">{error}</AlertDescription></Alert>}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <Card className="h-fit">
          <CardHeader><CardTitle>New note</CardTitle></CardHeader>
          <CardContent><NoteForm onSubmit={add} /></CardContent>
        </Card>

        <section aria-label="Your notes" className="space-y-4">
          {loading && <p className="text-muted-foreground">Loading your notes…</p>}
          {!loading && notes.length === 0 && !error && (
            <Card><CardContent className="p-6 text-muted-foreground">No notes yet. Use the form to add your first one.</CardContent></Card>
          )}
          {notes.map((n) => <NoteItem key={n.id} note={n} onUpdate={update} onDelete={remove} />)}
        </section>
      </div>
    </>
  );
}
