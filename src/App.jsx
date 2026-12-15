import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import Notes from "@/pages/Notes";
import NotFound from "@/pages/NotFound";
import { isFirebaseConfigured } from "@/lib/firebase";

export default function App() {
  if (!isFirebaseConfigured) {
    return (
      <div className="mx-auto max-w-xl p-8">
        <h1 className="text-2xl font-bold">Firebase is not configured</h1>
        <p className="mt-2 text-muted-foreground">Copy <code>.env.example</code> to <code>.env</code>, add your Firebase web config, then restart the dev server.</p>
      </div>
    );
  }
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
