"use client";

import dynamic from "next/dynamic";
import { Card, Skeleton } from "antd";
import type { LastEarningsProps } from "@/components/LastEarnings";

const LastEarnings = dynamic(() => import("@/components/LastEarnings"), {
  ssr: false,
  loading: () => (
    <Card title="Earnings trend" variant="borderless">
      <Skeleton active paragraph={{ rows: 4 }} />
    </Card>
  ),
});

export default function LazyLastEarnings(props: LastEarningsProps) {
  return <LastEarnings {...props} />;
}
