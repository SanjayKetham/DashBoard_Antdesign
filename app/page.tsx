
import React, { Suspense } from "react";
import { Skeleton } from "antd";
import EarningsDashboard from "@/components/EarningsDashboard";

export default function Home() {
  return (
    <Suspense fallback={<Skeleton active paragraph={{ rows: 8 }} />}>
      <EarningsDashboard />
    </Suspense>
  );
}
