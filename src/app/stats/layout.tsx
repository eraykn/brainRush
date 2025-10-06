import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Statistics - BrainRush",
  description: "BrainRush istatistikleriniz ve performans analiziniz",
};

export default function StatsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
