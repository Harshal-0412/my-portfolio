
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Portfolio | AI Engineer & Python Developer",
  description:
    "Explore my professional experience, AI and machine learning projects, technical skills, certifications and coding profiles.",
  keywords: [
    "AI Engineer",
    "Python Developer",
    "Machine Learning",
    "Generative AI",
    "Data Science",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" data-palette="rose">
      <body>{children}</body>
    </html>
  );
}
