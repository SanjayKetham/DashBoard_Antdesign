import React, { Suspense } from "react";
import { Skeleton } from "antd";
import LoansDashboard from "@/components/LoansDashboard";

export default function LoansPage() {
  return (
    <Suspense fallback={<Skeleton active paragraph={{ rows: 8 }} />}>
      <LoansDashboard />
    </Suspense>
  );
}
