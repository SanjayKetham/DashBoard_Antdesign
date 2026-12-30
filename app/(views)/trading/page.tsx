import React, { Suspense } from "react";
import { Skeleton } from "antd";
import TradingDashboard from "@/components/TradingDashboard";

export default function TradingPage() {
  return (
    <Suspense fallback={<Skeleton active paragraph={{ rows: 8 }} />}>
      <TradingDashboard />
    </Suspense>
  );
}
