import type { Metadata } from "next";
import { build } from "@/content/practices";
import { PracticePage } from "@/components/practice/practice-page";

export const metadata: Metadata = build.meta;

export default function BuildPage() {
  return <PracticePage practice={build} />;
}
