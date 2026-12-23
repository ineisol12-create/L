import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "GLOWUP//30 — The Community Animation Series", description: "One original character, one evolving story, and a community-built glow-up." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }