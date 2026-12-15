import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import FormField from "@/components/FormField";
import { useAuth } from "@/context/AuthContext";
import { friendlyError } from "@/lib/authErrors";
import { validateRegister } from "@/lib/validators";

export default function Register() {
  const { user, loading, register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [busy, setBusy] = useState(false);

  if (loading) return null;
  if (user) return <Navigate to="/login" replace />;

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const found = validateRegister(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    setFormError(null);
    try {
      await register(values.email, values.password); // creates the account and sends the verification email
      navigate("/login", { replace: true, state: { registered: true } });
    } catch (err) {
      setFormError(friendlyError(err));
      setBusy(false);
    }
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Create your account</CardTitle>
        <CardDescription>Only @ac.bd addresses can register. We will email you a link to verify it.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {formError && <Alert variant="destructive"><AlertDescription className="mt-0">{formError}</AlertDescription></Alert>}
        <form onSubmit={submit} noValidate className="space-y-4">
          <FormField label="Institutional email" htmlFor="email" error={errors.email}>
            <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@iiuc.ac.bd" value={values.email} onChange={change} aria-invalid={!!errors.email} />
          </FormField>
          <FormField label="Password" htmlFor="password" error={errors.password}>
            <Input id="password" name="password" type="password" autoComplete="new-password" value={values.password} onChange={change} aria-invalid={!!errors.password} />
          </FormField>
          <FormField label="Confirm password" htmlFor="confirm" error={errors.confirm}>
            <Input id="confirm" name="confirm" type="password" autoComplete="new-password" value={values.confirm} onChange={change} aria-invalid={!!errors.confirm} />
          </FormField>
          <Button type="submit" className="w-full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
        </form>
        <p className="text-center text-sm text-muted-foreground">
          Already registered? <Link to="/login" className="font-medium text-primary underline underline-offset-4">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
