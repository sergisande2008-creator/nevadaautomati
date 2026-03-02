"use client";
import dynamic from "next/dynamic";

const Benefits = dynamic(() => import("@/components/sections/benefits"), { ssr: false });

export default function BenefitsClient() {
  return <Benefits />;
}
