import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bloom — a little space to feel better",
  description: "A gentle space to check in with yourself, build small habits, and care for your mental wellbeing.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
