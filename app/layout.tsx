import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haven | Church Community",
  description: "A welcoming place for church community, learning, and reflection.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
