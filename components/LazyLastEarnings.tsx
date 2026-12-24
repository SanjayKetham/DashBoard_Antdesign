"use client";

import dynamic from "next/dynamic";
import { Card, Skeleton } from "antd";

const LastEarnings = dynamic(() => import("@/components/LastEarnings"), {
  ssr: false,
  loading: () => (
    <Card title="Earnings in last 28 days">
      <Skeleton active paragraph={{ rows: 4 }} />
    </Card>
  ),
});

export default function LazyLastEarnings() {
  return <LastEarnings />;
}
