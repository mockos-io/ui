import type { ReactNode } from "react";
import { AuthProvider } from "./_context/AuthContext";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
