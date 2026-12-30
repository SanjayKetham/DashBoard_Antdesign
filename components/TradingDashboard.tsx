"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Button,
  Card,
  Col,
  Empty,
  Input,
  Row,
  Segmented,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
  theme,
  type TableColumnsType,
} from "antd";
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import {
  tradingPositionsData,
  type TradingPositionItem,
  type TradingSector,
} from "@/data/dashboardData";

const { Text } = Typography;

type PerformanceFilter = "all" | "gainers" | "losers";
type SectorFilter = "all" | TradingSector;
type TradingSortOption =
  | "value-desc"
  | "value-asc"
  | "change-desc"
  | "change-asc"
  | "shares-desc"
  | "symbol-asc";

const VALID_PERFS: PerformanceFilter[] = ["all", "gainers", "losers"];
const VALID_SECTORS: TradingSector[] = [
  "Technology",
  "Consumer",
  "ETF",
  "Finance",
];

function parsePerf(raw: string | null): PerformanceFilter {
  return raw && VALID_PERFS.includes(raw as PerformanceFilter)
    ? (raw as PerformanceFilter)
    : "all";
}

function parseSector(raw: string | null): SectorFilter {
  return raw && VALID_SECTORS.includes(raw as TradingSector)
    ? (raw as TradingSector)
    : "all";
}

const columns: TableColumnsType<TradingPositionItem> = [
  {
    title: "Symbol",
    dataIndex: "symbol",
    key: "symbol",
    render: (symbol: string) => <strong>{symbol}</strong>,
  },
  {
    title: "Asset",
    dataIndex: "name",
    key: "name",
    render: (name: string, record: TradingPositionItem) => (
      <div>
        <div>{name}</div>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {record.sector}
        </Text>
      </div>
    ),
  },
  { title: "Shares", dataIndex: "shares", key: "shares" },
  { title: "Price", dataIndex: "price", key: "price" },
  {
    title: "24h Change",
    dataIndex: "change",
    key: "change",
    render: (change: string, record: TradingPositionItem) => (
      <Tag color={record.changePercent >= 0 ? "green" : "red"}>{change}</Tag>
    ),
  },
  { title: "Market Value", dataIndex: "value", key: "value", align: "right" },
];

/**
 * Trading overview with URL-persisted performance & sector filters,
 * dynamic portfolio KPIs, and local search/sort controls.
 */
export default function TradingDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { token } = theme.useToken();

  const perf = parsePerf(searchParams.get("perf"));
  const sector = parseSector(searchParams.get("sector"));
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<TradingSortOption>("value-desc");

  const updateParams = (updates: {
    perf?: PerformanceFilter;
    sector?: SectorFilter;
  }) => {
    const next = new URLSearchParams(searchParams.toString());

    if (updates.perf !== undefined) {
      if (updates.perf === "all") next.delete("perf");
      else next.set("perf", updates.perf);
    }

    if (updates.sector !== undefined) {
      if (updates.sector === "all") next.delete("sector");
      else next.set("sector", updates.sector);
    }

    const queryString = next.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const resetFilters = () => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const hasActiveGlobalFilters = perf !== "all" || sector !== "all";

  const globalFilteredPositions = useMemo(() => {
    return tradingPositionsData.filter((pos) => {
      const matchesPerf =
        perf === "all" ||
        (perf === "gainers" ? pos.changePercent > 0 : pos.changePercent < 0);
      const matchesSector = sector === "all" || pos.sector === sector;
      return matchesPerf && matchesSector;
    });
  }, [perf, sector]);

  const { portfolioValue, todaysPnl, avgChange } = useMemo(() => {
    const value = globalFilteredPositions.reduce(
      (sum, pos) => sum + pos.marketValue,
      0
    );
    const pnl = globalFilteredPositions.reduce(
      (sum, pos) => sum + pos.dayPnlValue,
      0
    );
    const avg =
      globalFilteredPositions.length > 0
        ? globalFilteredPositions.reduce(
            (sum, pos) => sum + pos.changePercent,
            0
          ) / globalFilteredPositions.length
        : 0;
    return { portfolioValue: value, todaysPnl: pnl, avgChange: avg };
  }, [globalFilteredPositions]);

  const visiblePositions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? globalFilteredPositions.filter(
          (pos) =>
            pos.symbol.toLowerCase().includes(normalized) ||
            pos.name.toLowerCase().includes(normalized)
        )
      : globalFilteredPositions;

    return [...filtered].sort((a, b) => {
      if (sortBy === "value-asc") return a.marketValue - b.marketValue;
      if (sortBy === "change-desc") return b.changePercent - a.changePercent;
      if (sortBy === "change-asc") return a.changePercent - b.changePercent;
      if (sortBy === "shares-desc") return b.shares - a.shares;
      if (sortBy === "symbol-asc") return a.symbol.localeCompare(b.symbol);
      return b.marketValue - a.marketValue;
    });
  }, [globalFilteredPositions, query, sortBy]);

  const isPnlPositive = todaysPnl >= 0;

  return (
    <div>
      <PageHeader
        title="Trading"
        subtitle="Portfolio overview, open positions, and daily performance"
        extra={
          <Space wrap size={8}>
            <div style={{ width: 210, flexShrink: 0 }}>
              <Segmented<PerformanceFilter>
                block
                value={perf}
                onChange={(val) => updateParams({ perf: val })}
                options={[
                  { label: "All", value: "all" },
                  { label: "Gainers", value: "gainers" },
                  { label: "Losers", value: "losers" },
                ]}
              />
            </div>
            <Select<SectorFilter>
              value={sector}
              onChange={(val) => updateParams({ sector: val })}
              style={{ width: 150, flexShrink: 0 }}
              options={[
                { label: "All Sectors", value: "all" },
                ...VALID_SECTORS.map((s) => ({ label: s, value: s })),
              ]}
            />
            <Button
              type="text"
              icon={<CloseCircleOutlined />}
              onClick={resetFilters}
              disabled={!hasActiveGlobalFilters}
              style={{
                color: token.colorTextSecondary,
                visibility: hasActiveGlobalFilters ? "visible" : "hidden",
              }}
            >
              Reset
            </Button>
            <Button type="primary">New Order</Button>
          </Space>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Portfolio Value"
              value={portfolioValue}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Today's P&L"
              value={Math.abs(todaysPnl)}
              precision={2}
              prefix={isPnlPositive ? "+$" : "-$"}
              styles={{
                content: { color: isPnlPositive ? "#3f8600" : "#cf1322" },
              }}
              suffix={isPnlPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Avg. 24h Change"
              value={avgChange}
              precision={2}
              prefix={avgChange > 0 ? "+" : undefined}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Open Positions"
              value={globalFilteredPositions.length}
            />
          </Card>
        </Col>
      </Row>

      <Card
        title={`Holdings (${visiblePositions.length} of ${tradingPositionsData.length})`}
        variant="borderless"
        extra={
          <Space size={8} wrap>
            <Input.Search
              placeholder="Search symbol or asset..."
              allowClear
              size="small"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: 195 }}
            />
            <Select<TradingSortOption>
              size="small"
              value={sortBy}
              onChange={setSortBy}
              style={{ width: 150 }}
              options={[
                { value: "value-desc", label: "Highest value" },
                { value: "value-asc", label: "Lowest value" },
                { value: "change-desc", label: "Top gainers" },
                { value: "change-asc", label: "Top losers" },
                { value: "shares-desc", label: "Most shares" },
                { value: "symbol-asc", label: "Symbol A–Z" },
              ]}
            />
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={visiblePositions}
          pagination={false}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No positions match the selected filters"
              >
                {(hasActiveGlobalFilters || query.trim().length > 0) && (
                  <Button type="link" onClick={resetFilters}>
                    Clear filters
                  </Button>
                )}
              </Empty>
            ),
          }}
        />
      </Card>
    </div>
  );
}
