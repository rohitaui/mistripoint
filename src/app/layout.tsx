import type { Metadata } from "next";
import "./globals.css";
import "./marketplace.css";
export const metadata: Metadata = {
  title: "MistriPoint | Home improvement, made simple",
  description: "Find trusted home improvement, renovation, interiors and property maintenance services in Raipur with MistriPoint.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}