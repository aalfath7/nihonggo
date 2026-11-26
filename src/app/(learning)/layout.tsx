import { Sidebar } from "@/components/dashboard/Sidebar";
import type { ReactNode } from "react";

export default function LearningLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-12">{children}</main>
    </div>
  );
}
