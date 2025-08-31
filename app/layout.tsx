export const metadata = {
  title: "Royal Medical Centre — Kitwe",
  description: "Family healthcare, diagnostics, specialists, and in‑patient services in Kitwe, Zambia."
};
import "./globals.css";
import React from "react";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="antialiased">{children}</body></html>);
}
