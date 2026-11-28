// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { PAGES, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(PAGES.account);

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
