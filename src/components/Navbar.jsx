import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BookOpenText, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isMember, logout } = useAuth();
  const navigate = useNavigate();

  const links = isMember
    ? [{ to: "/", label: "Home" }, { to: "/dashboard", label: "Dashboard" }, { to: "/notes", label: "My Notes" }]
    : [{ to: "/", label: "Home" }, { to: "/login", label: "Sign in" }, { to: "/register", label: "Register" }];

  const linkClass = ({ isActive }) =>
    cn(
      "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
      isActive && "bg-accent text-accent-foreground underline decoration-2 underline-offset-8"
    );

  const signOut = async () => {
    setOpen(false);
    await logout();
    navigate("/", { replace: true });
  };

  const items = (onClick) =>
    links.map((l) => (
      <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass} onClick={onClick}>
        {l.label}
      </NavLink>
    ));

  return (
    <header className="sticky top-0 z-20 border-b bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-serif text-lg font-bold text-primary">
          <BookOpenText className="size-5" aria-hidden="true" /> Campus Workspace
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {items()}
          {user && (
            <div className="ml-3 flex items-center gap-2 border-l pl-3">
              <span className="max-w-48 truncate text-sm text-muted-foreground" title={user.email}>{user.email}</span>
              <Button variant="outline" size="sm" onClick={signOut}><LogOut className="size-4" /> Sign out</Button>
            </div>
          )}
        </nav>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t p-3 md:hidden" aria-label="Mobile">
          {items(() => setOpen(false))}
          {user && (
            <div className="mt-2 space-y-2 border-t pt-3">
              <p className="truncate px-3 text-sm text-muted-foreground">{user.email}</p>
              <Button variant="outline" className="w-full" onClick={signOut}><LogOut className="size-4" /> Sign out</Button>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
