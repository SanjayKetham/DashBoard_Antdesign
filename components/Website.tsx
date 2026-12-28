"use client";

import React from "react";
import TopEarningsCard from "@/components/TopEarningsCard";
import { websiteTopEarnings } from "@/data/dashboardData";

export default function Website() {
  return (
    <TopEarningsCard
      title="Top earnings from Website"
      items={websiteTopEarnings}
      imageAlt="Website article thumbnail"
    />
  );
}
