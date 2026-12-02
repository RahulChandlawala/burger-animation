import type { Metadata } from "next";
import Builder from "@/components/builder/Builder";

export const metadata: Metadata = {
  title: "Build your burger",
  description:
    "Pick your bun, patties, cheese, vegetables, sauces and add-ons, watch your burger stack up and see the price as you go.",
  alternates: { canonical: "/build" },
};

export default function BuildPage() {
  return <Builder />;
}
