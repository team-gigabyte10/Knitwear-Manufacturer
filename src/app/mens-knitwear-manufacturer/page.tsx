import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getManufacturerBySlug } from "@/data/manufacturers";
import { ManufacturerPageView } from "@/components/ManufacturerPageView";

const SLUG = "mens-knitwear-manufacturer";
const data = getManufacturerBySlug(SLUG);

export const metadata: Metadata = {
  title: data?.seoTitle ?? "Men's Knitwear Manufacturer",
  description: data?.seoDescription,
};

export default function MensKnitwearManufacturerPage() {
  if (!data) notFound();
  return <ManufacturerPageView data={data} />;
}
