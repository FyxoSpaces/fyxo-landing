import type { Metadata } from "next";
import { connect } from "@/content/practices";
import { PracticePage } from "@/components/practice/practice-page";

export const metadata: Metadata = connect.meta;

export default function ConnectPage() {
  return <PracticePage practice={connect} />;
}
