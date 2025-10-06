import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reaction Time - BrainRush",
  description: "Görsel reflekslerinizi test edin - BrainRush Reaction Time testi",
};

export default function ReactionTimeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
