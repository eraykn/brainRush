import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile - BrainRush",
  description: "BrainRush kullanıcı profili ve istatistikleriniz",
};

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
