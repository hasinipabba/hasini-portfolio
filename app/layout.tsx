import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/oswald";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/press-start-2p";
import "./style.css";

export const metadata: Metadata = {
  title: "Hasini Pabba — AI/ML Student & Full-Stack Developer",
  description:
    "Portfolio of Hasini Pabba, B.Tech AI/ML student at NIAT Hyderabad building full-stack and applied AI projects including Lost & Found Detective, Last Signal, and Inventra.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
