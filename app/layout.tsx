import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "PatchPath AI — From issue to implementation", description: "Turn GitHub issues into evidence-backed implementation plans, verified file maps, and PR-ready checklists." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }