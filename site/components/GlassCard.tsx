"use client";
import React from "react";

type Props = { className?: string; children: React.ReactNode };
export default function GlassCard({ className = "", children }: Props) {
  return <div className={`glass ${className}`}>{children}</div>;
}
