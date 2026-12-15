import { Navigate, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Lets only signed-in, email-verified @ac.bd users through. Everyone else goes to /login.
export default function ProtectedRoute({ children }) {
  const { loading, isMember } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex justify-center py-24 text-muted-foreground" role="status">
        <Loader2 className="size-6 animate-spin" aria-label="Checking your session" />
      </div>
    );
  }
  if (!isMember) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}
