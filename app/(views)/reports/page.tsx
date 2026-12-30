import React, { Suspense } from "react";
import { Skeleton } from "antd";
import ReportsDashboard from "@/components/ReportsDashboard";

export default function ReportsPage() {
  return (
    <Suspense fallback={<Skeleton active paragraph={{ rows: 8 }} />}>
      <ReportsDashboard />
    </Suspense>
  );
}
