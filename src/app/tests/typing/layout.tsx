import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Typing Test - BrainRush",
  description: "Yazma hızınızı test edin - BrainRush Typing Test",
};

export default function TypingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
