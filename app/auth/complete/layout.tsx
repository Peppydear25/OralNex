import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/auth/complete" },
  robots: { index: false, follow: false },
};

export default function AuthCompleteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
