import type { Metadata } from "next";
import "../client/src/index.css";

export const metadata: Metadata = {
  title: "Livemas Properties — Real Estate & Construction",
  description: "Livemas Properties — real estate and construction solutions in Kumasi, Ghana.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
