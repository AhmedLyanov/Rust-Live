import type { Metadata } from "next";
import { DashboardPage } from "@/pages/dashboard/dashboard";

export const metadata: Metadata = {
  title: "Creator Dashboard",
};

export default function Page() {
  return <DashboardPage />;
}
