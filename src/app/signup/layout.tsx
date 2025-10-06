import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up - BrainRush",
  description: "BrainRush'a katılın ve bilişsel yeteneklerinizi geliştirmeye başlayın",
};

export default function SignUpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
