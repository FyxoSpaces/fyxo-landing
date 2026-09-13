import type { Metadata } from "next";
import { design } from "@/content/practices";
import { PracticePage } from "@/components/practice/practice-page";

export const metadata: Metadata = design.meta;

export default function DesignPage() {
  return <PracticePage practice={design} />;
}
