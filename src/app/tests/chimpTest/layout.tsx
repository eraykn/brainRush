import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chimp Test - BrainRush",
  description: "Kısa süreli hafızanızı test edin - BrainRush Chimp Test",
};

export default function ChimpTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
