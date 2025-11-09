import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/firebase/AuthProvider";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AfterMeet | AI Post-Meeting Momentum",
  description:
    "The AI-powered tool that transforms meeting notes into actionable tasks, assignment, and first drafts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakarta.className} dark antialiased`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
