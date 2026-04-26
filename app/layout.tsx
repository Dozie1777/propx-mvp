import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PropX",
  description: "AI-powered property investment network and lifecycle platform."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
