import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import FormField from "@/components/FormField";
import VerifyNotice from "@/components/VerifyNotice";
import { useAuth } from "@/context/AuthContext";
import { friendlyError } from "@/lib/authErrors";
import { validateLogin } from "@/lib/validators";

export default function Login() {
  const { user, loading, isMember, login, loginWithGoogle } = useAuth();
  const location = useLocation();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [busy, setBusy] = useState(false);

  if (loading) return null;
  if (isMember) return <Navigate to={location.state?.from || "/dashboard"} replace />;
  if (user) return <VerifyNotice justRegistered={location.state?.registered} />;

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const attempt = async (fn) => {
    setBusy(true);
    setFormError(null);
    try { await fn(); } catch (err) { setFormError(friendlyError(err)); }
    setBusy(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validateLogin(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    attempt(() => login(values.email, values.password));
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Sign in</CardTitle>
        <CardDescription>Use your institutional email address (@ac.bd).</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {location.state?.from && !formError && (
          <Alert><AlertDescription className="mt-0">Sign in to open that page.</AlertDescription></Alert>
        )}
        {formError && <Alert variant="destructive"><AlertDescription className="mt-0">{formError}</AlertDescription></Alert>}
        <form onSubmit={submit} noValidate className="space-y-4">
          <FormField label="Email" htmlFor="email" error={errors.email}>
            <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@iiuc.ac.bd" value={values.email} onChange={change} aria-invalid={!!errors.email} />
          </FormField>
          <FormField label="Password" htmlFor="password" error={errors.password}>
            <Input id="password" name="password" type="password" autoComplete="current-password" value={values.password} onChange={change} aria-invalid={!!errors.password} />
          </FormField>
          <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
        </form>
        <div className="relative text-center text-sm text-muted-foreground">
          <span className="bg-card px-2">or</span>
        </div>
        <Button type="button" variant="outline" className="w-full" disabled={busy} onClick={() => attempt(loginWithGoogle)}>
          Continue with Google
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          New here? <Link to="/register" className="font-medium text-primary underline underline-offset-4">Create an account</Link>
        </p>
      </CardContent>
    </Card>
  );
}
