import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "BMLA Final Prep",
  description: "Fast exam prep system for BMLA final"
};

const navItems = [
  ["Dashboard", "/"],
  ["Roadmap", "/roadmap"],
  ["Learn", "/learn"],
  ["Practice", "/practice"],
  ["Formulas", "/formulas"],
  ["Mistakes", "/mistakes"],
  ["Mock Tests", "/mock-tests"],
  ["Planner", "/planner"],
  ["Resources", "/resources"]
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <Link className="brand" href="/">
            <span>BMLA</span>
            <strong>Final Prep</strong>
          </Link>
          <nav>
            {navItems.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
