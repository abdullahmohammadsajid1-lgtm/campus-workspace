import { useState } from "react";
import { MailCheck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { friendlyError } from "@/lib/authErrors";

// Shown to a signed-in user whose email is not verified yet. They cannot enter the workspace until it is.
export default function VerifyNotice({ justRegistered }) {
  const { user, resendVerification, refreshVerification, logout } = useAuth();
  const [feedback, setFeedback] = useState(null);
  const [busy, setBusy] = useState(false);

  const run = async (fn) => {
    setBusy(true);
    setFeedback(null);
    try { await fn(); } catch (err) { setFeedback({ type: "destructive", text: friendlyError(err) }); }
    setBusy(false);
  };

  const resend = () => run(async () => {
    await resendVerification();
    setFeedback({ type: "success", text: "Verification email sent. Check your inbox and spam folder." });
  });

  const check = () => run(async () => {
    const verified = await refreshVerification();
    if (!verified) setFeedback({ type: "default", text: "Your email is not verified yet. Open the link in the email, then try again." });
  });

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <MailCheck className="size-8 text-primary" aria-hidden="true" />
        <CardTitle className="text-xl">Verify your email</CardTitle>
        <CardDescription>
          {justRegistered ? "Your account is created. " : ""}We sent a verification link to <strong>{user.email}</strong>. Open it to unlock your workspace.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {feedback && (
          <Alert variant={feedback.type}>
            <AlertDescription className="mt-0">{feedback.text}</AlertDescription>
          </Alert>
        )}
        <Button className="w-full" onClick={check} disabled={busy}>I have verified my email</Button>
        <Button className="w-full" variant="outline" onClick={resend} disabled={busy}>Resend verification email</Button>
        <Button className="w-full" variant="ghost" onClick={logout}>Sign out</Button>
      </CardContent>
    </Card>
  );
}
