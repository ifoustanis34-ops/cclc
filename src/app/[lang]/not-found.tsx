import type { Metadata } from "next";
import { NotFoundScreen } from "@/components/errors/ErrorScreens";

export const metadata: Metadata = { title: "Page introuvable / Page not found", robots: { index: false } };

export default function NotFound() {
  return <NotFoundScreen />;
}
