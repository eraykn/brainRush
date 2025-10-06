import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sequence Memory - BrainRush",
  description: "Hafıza becerilerinizi test edin - BrainRush Sequence Memory testi",
};

export default function SequenceMemoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
