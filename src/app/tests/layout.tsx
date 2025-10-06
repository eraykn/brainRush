import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tests - BrainRush",
  description: "Bilişsel yeteneklerinizi test edin - Reaksiyon hızı, hafıza, dikkat ve daha fazlası",
};

export default function TestsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
