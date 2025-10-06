import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aim Trainer - BrainRush",
  description: "Hedef vurma hızınızı test edin - BrainRush Aim Trainer",
};

export default function AimTrainerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
