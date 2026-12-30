import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getManufacturerBySlug } from "@/data/manufacturers";
import { ManufacturerPageView } from "@/components/ManufacturerPageView";

const SLUG = "cardigan-manufacturer";
const data = getManufacturerBySlug(SLUG);

export const metadata: Metadata = {
  title: data?.seoTitle ?? "Custom Cardigan Manufacturer",
  description: data?.seoDescription,
};

export default function CardiganManufacturerPage() {
  if (!data) notFound();
  return <ManufacturerPageView data={data} />;
}
