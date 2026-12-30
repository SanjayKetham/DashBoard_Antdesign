"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Button,
  Card,
  Col,
  Empty,
  Input,
  Progress,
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
import { CloseCircleOutlined, PlusOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import { loansData, type LoanItem } from "@/data/dashboardData";

const { Text } = Typography;

type LoanStatusFilter = "all" | "On Track" | "Paid Off";
type LoanSortOption =
  | "remaining-desc"
  | "remaining-asc"
  | "rate-desc"
  | "progress-desc"
  | "name-asc";

const VALID_STATUSES: LoanStatusFilter[] = ["all", "On Track", "Paid Off"];

function parseStatus(raw: string | null): LoanStatusFilter {
  return raw && VALID_STATUSES.includes(raw as LoanStatusFilter)
    ? (raw as LoanStatusFilter)
    : "all";
}

const columns: TableColumnsType<LoanItem> = [
  {
    title: "Loan",
    dataIndex: "name",
    key: "name",
    render: (name: string, record: LoanItem) => (
      <div>
        <Text strong>{name}</Text>
        <div>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.lender}
          </Text>
        </div>
      </div>
    ),
  },
  { title: "Principal", dataIndex: "principal", key: "principal" },
  { title: "Remaining", dataIndex: "remaining", key: "remaining" },
  { title: "APR", dataIndex: "rate", key: "rate" },
  {
    title: "Monthly EMI",
    dataIndex: "emiValue",
    key: "emiValue",
    render: (emi: number) => (emi > 0 ? `$${emi.toLocaleString("en-US")}` : "—"),
  },
  { title: "Next Due", dataIndex: "nextDue", key: "nextDue" },
  {
    title: "Repaid",
    dataIndex: "progress",
    key: "progress",
    render: (percent: number) => (
      <Progress percent={percent} size="small" style={{ width: 120 }} />
    ),
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: LoanItem["status"]) => (
      <Tag color={status === "Paid Off" ? "green" : "blue"}>{status}</Tag>
    ),
  },
];

/**
 * Loans overview with URL-persisted status filter, dynamic KPI totals,
 * and local search/sort controls.
 */
export default function LoansDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { token } = theme.useToken();

  const status = parseStatus(searchParams.get("status"));
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<LoanSortOption>("remaining-desc");

  const updateStatus = (nextStatus: LoanStatusFilter) => {
    const next = new URLSearchParams(searchParams.toString());
    if (nextStatus === "all") next.delete("status");
    else next.set("status", nextStatus);
    const queryString = next.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const resetFilters = () => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const hasActiveGlobalFilters = status !== "all";

  const statusFilteredLoans = useMemo(() => {
    return status === "all"
      ? loansData
      : loansData.filter((loan) => loan.status === status);
  }, [status]);

  const summary = useMemo(() => {
    return statusFilteredLoans.reduce(
      (acc, loan) => {
        acc.totalBorrowed += loan.principalValue;
        acc.remainingBalance += loan.remainingValue;
        acc.monthlyEmi += loan.emiValue;
        if (loan.status === "On Track") acc.activeCount += 1;
        return acc;
      },
      { totalBorrowed: 0, remainingBalance: 0, monthlyEmi: 0, activeCount: 0 }
    );
  }, [statusFilteredLoans]);

  const visibleLoans = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? statusFilteredLoans.filter(
          (loan) =>
            loan.name.toLowerCase().includes(normalized) ||
            loan.lender.toLowerCase().includes(normalized)
        )
      : statusFilteredLoans;

    return [...filtered].sort((a, b) => {
      if (sortBy === "remaining-asc") return a.remainingValue - b.remainingValue;
      if (sortBy === "rate-desc") return b.rateValue - a.rateValue;
      if (sortBy === "progress-desc") return b.progress - a.progress;
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      return b.remainingValue - a.remainingValue;
    });
  }, [statusFilteredLoans, query, sortBy]);

  return (
    <div>
      <PageHeader
        title="Loans"
        subtitle="Track active loans, repayment progress, and upcoming EMIs"
        extra={
          <Space wrap size={8}>
            <div style={{ width: 220, flexShrink: 0 }}>
              <Segmented<LoanStatusFilter>
                block
                value={status}
                onChange={updateStatus}
                options={[
                  { label: "All", value: "all" },
                  { label: "On Track", value: "On Track" },
                  { label: "Paid Off", value: "Paid Off" },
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
            <Button type="primary" icon={<PlusOutlined />}>
              Add Loan
            </Button>
          </Space>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Total Borrowed"
              value={summary.totalBorrowed}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Remaining Balance"
              value={summary.remainingBalance}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Monthly EMI Total"
              value={summary.monthlyEmi}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title={status === "Paid Off" ? "Paid Off Loans" : "Active Loans"}
              value={
                status === "Paid Off"
                  ? statusFilteredLoans.length
                  : summary.activeCount
              }
            />
          </Card>
        </Col>
      </Row>

      <Card
        title={`Loan Accounts (${visibleLoans.length} of ${loansData.length})`}
        variant="borderless"
        extra={
          <Space size={8} wrap>
            <Input.Search
              placeholder="Search loan or lender..."
              allowClear
              size="small"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: 190 }}
            />
            <Select<LoanSortOption>
              size="small"
              value={sortBy}
              onChange={setSortBy}
              style={{ width: 160 }}
              options={[
                { value: "remaining-desc", label: "Highest remaining" },
                { value: "remaining-asc", label: "Lowest remaining" },
                { value: "rate-desc", label: "Highest APR" },
                { value: "progress-desc", label: "Highest % repaid" },
                { value: "name-asc", label: "Name A–Z" },
              ]}
            />
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={visibleLoans}
          pagination={false}
          scroll={{ x: 760 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No loans match the selected filters"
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
