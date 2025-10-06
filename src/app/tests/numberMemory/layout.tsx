import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Number Memory - BrainRush",
  description: "Sayı hafızanızı test edin - BrainRush Number Memory testi",
};

export default function NumberMemoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
