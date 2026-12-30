"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  App,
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
  theme,
  type TableColumnsType,
} from "antd";
import { CloseCircleOutlined, DownloadOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import {
  monthlyReportsData,
  reportYearOptions,
  type MonthlyReportItem,
} from "@/data/dashboardData";

type ReportYear = "2026" | "2025";
type ReportStatusFilter = "all" | "Current" | "Closed";
type ReportSortOption =
  | "month-desc"
  | "month-asc"
  | "income-desc"
  | "expenses-desc"
  | "net-desc";

const VALID_YEARS: ReportYear[] = ["2026", "2025"];
const VALID_STATUSES: ReportStatusFilter[] = ["all", "Current", "Closed"];

function parseYear(raw: string | null): ReportYear {
  return raw && VALID_YEARS.includes(raw as ReportYear)
    ? (raw as ReportYear)
    : "2026";
}

function parseStatus(raw: string | null): ReportStatusFilter {
  return raw && VALID_STATUSES.includes(raw as ReportStatusFilter)
    ? (raw as ReportStatusFilter)
    : "all";
}

const columns: TableColumnsType<MonthlyReportItem> = [
  { title: "Month", dataIndex: "month", key: "month" },
  { title: "Income", dataIndex: "income", key: "income" },
  { title: "Expenses", dataIndex: "expenses", key: "expenses" },
  { title: "Net Savings", dataIndex: "net", key: "net" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: MonthlyReportItem["status"]) => (
      <Tag color={status === "Current" ? "blue" : "default"}>{status}</Tag>
    ),
  },
];

function exportReportsCsv(rows: MonthlyReportItem[], year: ReportYear) {
  const header = ["Month", "Income", "Expenses", "Net Savings", "Status"];
  const lines = rows.map((row) =>
    [row.month, row.incomeValue, row.expensesValue, row.netValue, row.status].join(",")
  );
  const csv = [header.join(","), ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `reports-${year}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Reports overview with URL-persisted year & status filters, dynamic KPIs,
 * local month search/sort, and CSV export of the visible rows.
 */
export default function ReportsDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { token } = theme.useToken();
  const { message } = App.useApp();

  const year = parseYear(searchParams.get("year"));
  const status = parseStatus(searchParams.get("status"));
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<ReportSortOption>("month-desc");

  const updateParams = (updates: {
    year?: ReportYear;
    status?: ReportStatusFilter;
  }) => {
    const next = new URLSearchParams(searchParams.toString());

    if (updates.year !== undefined) {
      if (updates.year === "2026") next.delete("year");
      else next.set("year", updates.year);
    }

    if (updates.status !== undefined) {
      if (updates.status === "all") next.delete("status");
      else next.set("status", updates.status);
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

  const hasActiveGlobalFilters = year !== "2026" || status !== "all";

  const yearReports = useMemo(
    () => monthlyReportsData.filter((row) => row.year === year),
    [year]
  );

  const globalFilteredReports = useMemo(() => {
    return status === "all"
      ? yearReports
      : yearReports.filter((row) => row.status === status);
  }, [yearReports, status]);

  const { netSavings, savingsRate, taxReserve } = useMemo(() => {
    const income = globalFilteredReports.reduce(
      (sum, row) => sum + row.incomeValue,
      0
    );
    const net = globalFilteredReports.reduce((sum, row) => sum + row.netValue, 0);
    const rate = income > 0 ? (net / income) * 100 : 0;
    const tax = net > 0 ? net * 0.25 : 0;
    return { netSavings: net, savingsRate: rate, taxReserve: tax };
  }, [globalFilteredReports]);

  const visibleReports = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? globalFilteredReports.filter((row) =>
          row.month.toLowerCase().includes(normalized)
        )
      : globalFilteredReports;

    return [...filtered].sort((a, b) => {
      if (sortBy === "month-asc") return a.monthIndex - b.monthIndex;
      if (sortBy === "income-desc") return b.incomeValue - a.incomeValue;
      if (sortBy === "expenses-desc") return b.expensesValue - a.expensesValue;
      if (sortBy === "net-desc") return b.netValue - a.netValue;
      return b.monthIndex - a.monthIndex;
    });
  }, [globalFilteredReports, query, sortBy]);

  const handleExport = () => {
    if (visibleReports.length === 0) {
      message.warning("No statements to export");
      return;
    }
    exportReportsCsv(visibleReports, year);
    message.success(`Exported ${visibleReports.length} statements`);
  };

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Monthly income vs. expense summaries and exports"
        extra={
          <Space wrap size={8}>
            <Select<ReportYear>
              value={year}
              onChange={(val) => updateParams({ year: val })}
              style={{ width: 110, flexShrink: 0 }}
              options={reportYearOptions}
            />
            <div style={{ width: 204, flexShrink: 0 }}>
              <Segmented<ReportStatusFilter>
                block
                value={status}
                onChange={(val) => updateParams({ status: val })}
                options={[
                  { label: "All", value: "all" },
                  { label: "Current", value: "Current" },
                  { label: "Closed", value: "Closed" },
                ]}
              />
            </div>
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
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              onClick={handleExport}
            >
              Export CSV
            </Button>
          </Space>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title={`${year} Net Savings`}
              value={netSavings}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title="Savings Rate"
              value={savingsRate}
              precision={1}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title="Estimated Tax Reserve"
              value={taxReserve}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
      </Row>

      <Card
        title={`Monthly Statements (${visibleReports.length} of ${yearReports.length})`}
        variant="borderless"
        extra={
          <Space size={8} wrap>
            <Input.Search
              placeholder="Search month..."
              allowClear
              size="small"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: 170 }}
            />
            <Select<ReportSortOption>
              size="small"
              value={sortBy}
              onChange={setSortBy}
              style={{ width: 165 }}
              options={[
                { value: "month-desc", label: "Newest first" },
                { value: "month-asc", label: "Oldest first" },
                { value: "income-desc", label: "Highest income" },
                { value: "expenses-desc", label: "Highest expenses" },
                { value: "net-desc", label: "Highest net savings" },
              ]}
            />
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={visibleReports}
          pagination={false}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No monthly statements match the selected filters"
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
