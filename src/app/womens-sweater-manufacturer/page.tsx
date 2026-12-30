import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getManufacturerBySlug } from "@/data/manufacturers";
import { ManufacturerPageView } from "@/components/ManufacturerPageView";

const SLUG = "womens-sweater-manufacturer";
const data = getManufacturerBySlug(SLUG);

export const metadata: Metadata = {
  title: data?.seoTitle ?? "Women's Sweater Manufacturer",
  description: data?.seoDescription,
};

export default function WomensSweaterManufacturerPage() {
  if (!data) notFound();
  return <ManufacturerPageView data={data} />;
}
