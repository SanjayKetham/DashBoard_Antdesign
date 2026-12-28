"use client";

import React from "react";
import TopEarningsCard from "@/components/TopEarningsCard";
import { youtubeTopEarnings } from "@/data/dashboardData";

export default function Youtube() {
  return (
    <TopEarningsCard
      title="Top earnings from Youtube"
      items={youtubeTopEarnings}
      imageAlt="YouTube video thumbnail"
    />
  );
}
