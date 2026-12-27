import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/widgets/header";
import { syncCurrentUser } from "@/entities/user"
import "@/shared/styles/globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Rust Live",
    template: "%s | Rust Live",
  },
  description:
    "Rust Live — платформа для прямых трансляций с низкой задержкой, поддержкой стриминга через OBS Studio и живым чатом.",
  keywords: ["streaming", "live", "obs", "broadcast", "rust live", "chat"],
  openGraph: {
    title: "Rust Live — Live Streaming Platform",
    description:
      "Смотри и запускай прямые эфиры в реальном времени с минимальной задержкой.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await syncCurrentUser();
  return (
    <html lang="ru" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-bg-canvas font-sans text-fg-primary antialiased">
        <ClerkProvider
          appearance={{
            theme: dark,
          }}
        >
          <Header />
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
