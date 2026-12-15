import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FormField from "@/components/FormField";
import { validateNote } from "@/lib/validators";

// Used for both "add" and "edit". Parent passes onSubmit (async) and, when editing, initial + onCancel.
export default function NoteForm({ initial, submitLabel = "Add note", onSubmit, onCancel }) {
  const [values, setValues] = useState(initial ?? { title: "", content: "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const idPrefix = initial ? "edit" : "new";

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const found = validateNote(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    const ok = await onSubmit(values);
    setSaving(false);
    if (ok && !initial) setValues({ title: "", content: "" });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <FormField label="Title" htmlFor={`${idPrefix}-title`} error={errors.title}>
        <Input id={`${idPrefix}-title`} name="title" value={values.title} onChange={change} maxLength={100} aria-invalid={!!errors.title} />
      </FormField>
      <FormField label="Note" htmlFor={`${idPrefix}-content`} error={errors.content}>
        <Textarea id={`${idPrefix}-content`} name="content" rows={4} value={values.content} onChange={change} aria-invalid={!!errors.content} />
      </FormField>
      <div className="flex gap-2">
        <Button type="submit" disabled={saving}>{saving ? "Saving…" : submitLabel}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
