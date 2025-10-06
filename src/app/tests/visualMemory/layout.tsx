import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visual Memory - BrainRush",
  description: "Görsel hafızanızı test edin - BrainRush Visual Memory testi",
};

export default function VisualMemoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
