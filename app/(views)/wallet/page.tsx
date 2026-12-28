import React, { Suspense } from "react";
import { Skeleton } from "antd";
import WalletDashboard from "@/components/WalletDashboard";

export default function WalletPage() {
  return (
    <Suspense fallback={<Skeleton active paragraph={{ rows: 8 }} />}>
      <WalletDashboard />
    </Suspense>
  );
}
