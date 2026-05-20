import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AXIOM OS — Portfolio",
  description: "Senior Product Engineer & QA Architect — Interactive OS-themed portfolio. Boot in, explore projects, run the terminal.",
  keywords: ["portfolio", "developer", "QA engineer", "product engineer", "React Native", "automation"],
  authors: [{ name: "Dev" }],
  openGraph: {
    title: "AXIOM OS — Portfolio",
    description: "Your portfolio, as an operating system.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
