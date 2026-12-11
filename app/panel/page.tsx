import type { Metadata } from "next";
import { Panel } from "@/components/panel";

export const metadata: Metadata = {
  title: "Panel de reservas · Ascua",
  robots: { index: false },
};

export default function PaginaPanel() {
  return <Panel />;
}
