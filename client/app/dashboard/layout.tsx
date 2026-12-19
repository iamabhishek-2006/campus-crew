"use client";

import { AuthGuard } from "@/components/shared/auth-guard";
import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="p-2 flex-1 h-[calc(100vh-60px)] overflow-y-auto">
          {children}
        </div>
      </div>
    </AuthGuard>
  );
}

