import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verbal Memory - BrainRush",
  description: "Kelime hafızanızı test edin - BrainRush Verbal Memory testi",
};

export default function VerbalMemoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
