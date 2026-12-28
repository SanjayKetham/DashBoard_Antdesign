"use client";

import React, { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button, Col, Row, Segmented, Select, Space, theme } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import PageHeader from "@/components/PageHeader";
import EarningCards from "@/components/EarningCards";
import Youtube from "@/components/Youtube";
import Website from "@/components/Website";
import LazyLastEarnings from "@/components/LazyLastEarnings";
import {
  earningCardsByRange,
  getFilteredEarningsSeries,
  type EarningPlatform,
  type EarningRange,
} from "@/data/dashboardData";

type TrendFilter = "all" | "up" | "down";

const VALID_RANGES: EarningRange[] = ["7d", "28d", "90d", "ytd"];
const VALID_PLATFORMS: EarningPlatform[] = [
  "Youtube",
  "Facebook",
  "Website",
  "Buy me a coffee",
];
const VALID_TRENDS: TrendFilter[] = ["all", "up", "down"];

const RANGE_LABELS: Record<EarningRange, string> = {
  "7d": "Earnings in last 7 days",
  "28d": "Earnings in last 28 days",
  "90d": "Earnings in last 90 days",
  ytd: "Earnings year to date",
};

function parseRange(
  raw: string | null,
  fallback: EarningRange = "28d"
): EarningRange {
  return raw && VALID_RANGES.includes(raw as EarningRange)
    ? (raw as EarningRange)
    : fallback;
}

function parsePlatforms(raw: string | null): EarningPlatform[] {
  if (!raw) return [];
  return raw
    .split(",")
    .filter((p): p is EarningPlatform =>
      VALID_PLATFORMS.includes(p as EarningPlatform)
    );
}

function parseTrend(raw: string | null): TrendFilter {
  return raw && VALID_TRENDS.includes(raw as TrendFilter)
    ? (raw as TrendFilter)
    : "all";
}

/**
 * Earnings overview with URL-persisted global filters (range, platform, trend)
 * and per-widget search/sort/granularity controls.
 */
export default function EarningsDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { token } = theme.useToken();
  const { preferences } = useAppPreferences();
  const defaultRange = preferences.defaultRange;

  const range = parseRange(searchParams.get("range"), defaultRange);
  const platforms = useMemo(
    () => parsePlatforms(searchParams.get("platforms")),
    [searchParams]
  );
  const trend = parseTrend(searchParams.get("trend"));

  const updateParams = (updates: {
    range?: EarningRange;
    platforms?: EarningPlatform[];
    trend?: TrendFilter;
  }) => {
    const next = new URLSearchParams(searchParams.toString());

    if (updates.range !== undefined) {
      if (updates.range === defaultRange) next.delete("range");
      else next.set("range", updates.range);
    }

    if (updates.platforms !== undefined) {
      if (updates.platforms.length === 0) next.delete("platforms");
      else next.set("platforms", updates.platforms.join(","));
    }

    if (updates.trend !== undefined) {
      if (updates.trend === "all") next.delete("trend");
      else next.set("trend", updates.trend);
    }

    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const resetFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const hasActiveFilters =
    range !== defaultRange || platforms.length > 0 || trend !== "all";

  const filteredCards = useMemo(() => {
    return earningCardsByRange[range].filter((card) => {
      const matchesPlatform =
        platforms.length === 0 || platforms.includes(card.title);
      const matchesTrend = trend === "all" || card.trend === trend;
      return matchesPlatform && matchesTrend;
    });
  }, [range, platforms, trend]);

  const showYoutube =
    platforms.length === 0 || platforms.includes("Youtube");
  const showWebsite =
    platforms.length === 0 || platforms.includes("Website");
  const listColSpan = showYoutube && showWebsite ? 12 : 24;

  const chartData = useMemo(
    () => getFilteredEarningsSeries(range, platforms),
    [range, platforms]
  );

  return (
    <div>
      <PageHeader
        title="Earnings"
        subtitle="Track platform revenue, top performers, and daily trends"
        extra={
          <Space wrap size={8}>
            <div style={{ width: 208, flexShrink: 0 }}>
              <Segmented<EarningRange>
                block
                value={range}
                onChange={(val) => updateParams({ range: val })}
                options={[
                  { label: "7D", value: "7d" },
                  { label: "28D", value: "28d" },
                  { label: "90D", value: "90d" },
                  { label: "YTD", value: "ytd" },
                ]}
              />
            </div>
            <Select<EarningPlatform[]>
              mode="multiple"
              allowClear
              maxTagCount="responsive"
              placeholder="All Platforms"
              value={platforms}
              onChange={(val) => updateParams({ platforms: val })}
              style={{ width: 190, flexShrink: 0 }}
              options={VALID_PLATFORMS.map((p) => ({ label: p, value: p }))}
            />
            <div style={{ width: 156, flexShrink: 0 }}>
              <Segmented<TrendFilter>
                block
                value={trend}
                onChange={(val) => updateParams({ trend: val })}
                options={[
                  { label: "All", value: "all" },
                  { label: "Up", value: "up" },
                  { label: "Down", value: "down" },
                ]}
              />
            </div>
            <Button
              type="text"
              icon={<CloseCircleOutlined />}
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              style={{
                color: token.colorTextSecondary,
                visibility: hasActiveFilters ? "visible" : "hidden",
              }}
            >
              Reset
            </Button>
          </Space>
        }
      />

      <EarningCards cards={filteredCards} onResetFilters={resetFilters} />

      {(showYoutube || showWebsite) && (
        <Row style={{ marginBottom: 16 }} gutter={[16, 16]}>
          {showYoutube && (
            <Col xs={24} lg={listColSpan}>
              <Youtube />
            </Col>
          )}
          {showWebsite && (
            <Col xs={24} lg={listColSpan}>
              <Website />
            </Col>
          )}
        </Row>
      )}

      <LazyLastEarnings data={chartData} title={RANGE_LABELS[range]} />
    </div>
  );
}
