import React, { Suspense } from "react";
import { Skeleton } from "antd";
import ExpensesDashboard from "@/components/ExpensesDashboard";

export default function ExpensesPage() {
  return (
    <Suspense fallback={<Skeleton active paragraph={{ rows: 8 }} />}>
      <ExpensesDashboard />
    </Suspense>
  );
}
