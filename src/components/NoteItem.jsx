import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import NoteForm from "@/components/NoteForm";

export const formatDate = (ts) =>
  ts?.toDate ? ts.toDate().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Just now";

export default function NoteItem({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);

  if (editing) {
    return (
      <Card>
        <CardContent className="p-5">
          <NoteForm
            initial={{ title: note.title, content: note.content }}
            submitLabel="Save changes"
            onCancel={() => setEditing(false)}
            onSubmit={async (values) => {
              const ok = await onUpdate(note.id, values);
              if (ok) setEditing(false);
              return ok;
            }}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="break-words text-lg font-semibold">{note.title}</h3>
            <p className="text-sm text-muted-foreground">{formatDate(note.createdAt)}</p>
          </div>
          {!confirming && (
            <div className="flex shrink-0 gap-1">
              <Button variant="ghost" size="icon" onClick={() => setEditing(true)} aria-label={`Edit ${note.title}`}>
                <Pencil className="size-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setConfirming(true)} aria-label={`Delete ${note.title}`}>
                <Trash2 className="size-4" />
              </Button>
            </div>
          )}
        </div>
        <p className="max-w-prose whitespace-pre-wrap break-words text-foreground/90">{note.content}</p>
        {confirming && (
          <div className="flex flex-wrap items-center gap-2 rounded-md bg-destructive/10 p-3 text-sm">
            <span className="mr-auto text-destructive">Delete this note? This cannot be undone.</span>
            <Button size="sm" variant="destructive" onClick={() => onDelete(note.id)}>Delete note</Button>
            <Button size="sm" variant="outline" onClick={() => setConfirming(false)}>Keep note</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
