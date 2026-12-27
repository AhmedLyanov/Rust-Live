import { Sidebar } from "@/widgets/sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1">
      <Sidebar />
      {children}
    </div>
  );
}
