"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const FloatingChatbot = dynamic(
  () => import("@/components/FloatingChatbot"),
  { ssr: false }
);

export default function ChatbotWrapper() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  if (pathname === "/window-tinting-landing") return null;
  return <FloatingChatbot />;
}
