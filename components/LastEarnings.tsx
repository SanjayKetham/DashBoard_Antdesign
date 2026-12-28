"use client";

import React, { useMemo, useState } from "react";
import { Card, Segmented, theme } from "antd";
import { Column } from "@ant-design/plots";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import { lastEarningsData, type DailyEarningItem } from "@/data/dashboardData";

export type ChartGranularity = "daily" | "weekly";

export interface LastEarningsProps {
  data?: DailyEarningItem[];
  title?: string;
}

function aggregateWeekly(points: DailyEarningItem[]): DailyEarningItem[] {
  const buckets: DailyEarningItem[] = [];
  for (let i = 0; i < points.length; i += 7) {
    const chunk = points.slice(i, i + 7);
    const total = chunk.reduce((sum, item) => sum + item.value, 0);
    buckets.push({ data: `W${buckets.length + 1}`, value: total });
  }
  return buckets;
}

export default function LastEarnings({
  data = lastEarningsData,
  title = "Earnings in last 28 days",
}: LastEarningsProps) {
  const { token } = theme.useToken();
  const { preferences } = useAppPreferences();
  const isDark = preferences.themeMode === "dark";
  const [granularity, setGranularity] = useState<ChartGranularity>("daily");

  const chartData = useMemo(
    () => (granularity === "weekly" ? aggregateWeekly(data) : data),
    [data, granularity]
  );

  return (
    <Card
      title={title}
      variant="borderless"
      extra={
        <Segmented<ChartGranularity>
          size="small"
          value={granularity}
          onChange={setGranularity}
          options={[
            { label: "Daily", value: "daily" },
            { label: "Weekly", value: "weekly" },
          ]}
        />
      }
    >
      <Column
        key={preferences.themeMode}
        theme={isDark ? "classicDark" : "classic"}
        data={chartData}
        xField="data"
        yField="value"
        height={200}
        marginBottom={0}
        axis={{
          x: {
            labelFill: token.colorTextSecondary,
            lineStroke: token.colorBorderSecondary,
            tickStroke: token.colorBorderSecondary,
          },
          y: {
            labelFill: token.colorTextSecondary,
            gridStroke: token.colorBorderSecondary,
            tickStroke: token.colorBorderSecondary,
          },
        }}
      />
    </Card>
  );
}
