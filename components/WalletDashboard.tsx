"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  App,
  Button,
  Card,
  Col,
  Empty,
  Flex,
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
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  CloseCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import AddFundsModal from "@/components/AddFundsModal";
import PageHeader from "@/components/PageHeader";
import {
  linkedAccountsData,
  walletRangeReferenceDate,
  walletSummary,
  walletTransactionsData,
  type WalletRange,
  type WalletTransactionItem,
} from "@/data/dashboardData";

const { Text } = Typography;

type TransactionTypeFilter = "all" | "Credit" | "Debit";
type SortOption = "date-desc" | "date-asc" | "amount-desc" | "amount-asc";

const VALID_RANGES: WalletRange[] = ["7d", "30d", "90d", "all"];
const VALID_TYPES: TransactionTypeFilter[] = ["all", "Credit", "Debit"];
const VALID_ACCOUNTS = linkedAccountsData.map((a) => a.name);

const RANGE_DAYS: Record<Exclude<WalletRange, "all">, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
};

const RANGE_LABELS: Record<WalletRange, string> = {
  "7d": "Last 7 Days",
  "30d": "Last 30 Days",
  "90d": "Last 90 Days",
  all: "All Time",
};

const REFERENCE_TIME_MS = Date.parse(`${walletRangeReferenceDate}T00:00:00Z`);
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function parseRange(raw: string | null): WalletRange {
  return raw && VALID_RANGES.includes(raw as WalletRange)
    ? (raw as WalletRange)
    : "30d";
}

function parseAccount(raw: string | null): string {
  return raw && VALID_ACCOUNTS.includes(raw) ? raw : "all";
}

function parseType(raw: string | null): TransactionTypeFilter {
  return raw && VALID_TYPES.includes(raw as TransactionTypeFilter)
    ? (raw as TransactionTypeFilter)
    : "all";
}

function isWithinRange(isoDate: string, range: WalletRange): boolean {
  if (range === "all") return true;
  const txTimeMs = Date.parse(`${isoDate}T00:00:00Z`);
  const diffDays = (REFERENCE_TIME_MS - txTimeMs) / MS_PER_DAY;
  return diffDays >= 0 && diffDays <= RANGE_DAYS[range];
}

const columns: TableColumnsType<WalletTransactionItem> = [
  { title: "Description", dataIndex: "title", key: "title" },
  {
    title: "Account",
    dataIndex: "account",
    key: "account",
    render: (account: string) => <Text type="secondary">{account}</Text>,
  },
  { title: "Date", dataIndex: "date", key: "date" },
  {
    title: "Type",
    dataIndex: "type",
    key: "type",
    render: (type: WalletTransactionItem["type"]) => (
      <Tag color={type === "Credit" ? "green" : "red"}>{type}</Tag>
    ),
  },
  { title: "Amount", dataIndex: "amount", key: "amount", align: "right" },
];

/**
 * Wallet overview with URL-persisted global filters (range, account, type),
 * clickable linked accounts, dynamic KPI totals, and local search/sort controls.
 */
export default function WalletDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { token } = theme.useToken();
  const { message } = App.useApp();

  const range = parseRange(searchParams.get("range"));
  const account = parseAccount(searchParams.get("account"));
  const type = parseType(searchParams.get("type"));

  const [transactions, setTransactions] = useState<WalletTransactionItem[]>(
    walletTransactionsData
  );
  const [addFundsOpen, setAddFundsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("date-desc");

  const primaryAccountName =
    linkedAccountsData.find((a) => a.isPrimary)?.name ??
    linkedAccountsData[0]?.name ??
    "Main Checking";
  const defaultDepositAccount =
    account !== "all" ? account : primaryAccountName;

  const addedTotal = useMemo(() => {
    return transactions
      .filter((tx) => tx.key.startsWith("added-"))
      .reduce((sum, tx) => sum + tx.amountValue, 0);
  }, [transactions]);

  const handleAddFunds = (transaction: WalletTransactionItem) => {
    setTransactions((prev) => [transaction, ...prev]);
    setAddFundsOpen(false);
    message.success(
      `Added ${transaction.amount.slice(1)} to ${transaction.account}`
    );
  };

  const updateParams = (updates: {
    range?: WalletRange;
    account?: string;
    type?: TransactionTypeFilter;
  }) => {
    const next = new URLSearchParams(searchParams.toString());

    if (updates.range !== undefined) {
      if (updates.range === "30d") next.delete("range");
      else next.set("range", updates.range);
    }

    if (updates.account !== undefined) {
      if (updates.account === "all") next.delete("account");
      else next.set("account", updates.account);
    }

    if (updates.type !== undefined) {
      if (updates.type === "all") next.delete("type");
      else next.set("type", updates.type);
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

  const hasActiveGlobalFilters =
    range !== "30d" || account !== "all" || type !== "all";

  const globalFilteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesRange = isWithinRange(tx.isoDate, range);
      const matchesAccount = account === "all" || tx.account === account;
      const matchesType = type === "all" || tx.type === type;
      return matchesRange && matchesAccount && matchesType;
    });
  }, [transactions, range, account, type]);

  const { filteredIncome, filteredSpending } = useMemo(() => {
    return globalFilteredTransactions.reduce(
      (acc, tx) => {
        if (tx.type === "Credit") acc.filteredIncome += tx.amountValue;
        else acc.filteredSpending += tx.amountValue;
        return acc;
      },
      { filteredIncome: 0, filteredSpending: 0 }
    );
  }, [globalFilteredTransactions]);

  const visibleTransactions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? globalFilteredTransactions.filter((tx) =>
          tx.title.toLowerCase().includes(normalized)
        )
      : globalFilteredTransactions;

    return [...filtered].sort((a, b) => {
      if (sortBy === "date-asc") return a.isoDate.localeCompare(b.isoDate);
      if (sortBy === "amount-desc") return b.amountValue - a.amountValue;
      if (sortBy === "amount-asc") return a.amountValue - b.amountValue;
      return b.isoDate.localeCompare(a.isoDate);
    });
  }, [globalFilteredTransactions, query, sortBy]);

  const handleAccountCardClick = (accountName: string) => {
    updateParams({ account: account === accountName ? "all" : accountName });
  };

  return (
    <div>
      <PageHeader
        title="Wallet"
        subtitle="Manage balances, linked accounts, and recent transfers"
        extra={
          <Space wrap size={8}>
            <div style={{ width: 204, flexShrink: 0 }}>
              <Segmented<WalletRange>
                block
                value={range}
                onChange={(val) => updateParams({ range: val })}
                options={[
                  { label: "7D", value: "7d" },
                  { label: "30D", value: "30d" },
                  { label: "90D", value: "90d" },
                  { label: "All", value: "all" },
                ]}
              />
            </div>
            <Select<string>
              value={account}
              onChange={(val) => updateParams({ account: val })}
              style={{ width: 175, flexShrink: 0 }}
              options={[
                { label: "All Accounts", value: "all" },
                ...linkedAccountsData.map((acc) => ({
                  label: acc.name,
                  value: acc.name,
                })),
              ]}
            />
            <div style={{ width: 180, flexShrink: 0 }}>
              <Segmented<TransactionTypeFilter>
                block
                value={type}
                onChange={(val) => updateParams({ type: val })}
                options={[
                  { label: "All", value: "all" },
                  { label: "Credit", value: "Credit" },
                  { label: "Debit", value: "Debit" },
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
              icon={<PlusOutlined />}
              type="primary"
              onClick={() => setAddFundsOpen(true)}
            >
              Add Funds
            </Button>
          </Space>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Available Balance"
              value={walletSummary.availableBalance + addedTotal}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title={`Income (${RANGE_LABELS[range]})`}
              value={filteredIncome}
              precision={2}
              prefix="$"
              styles={{ content: { color: "#3f8600" } }}
              suffix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title={`Spending (${RANGE_LABELS[range]})`}
              value={filteredSpending}
              precision={2}
              prefix="$"
              styles={{ content: { color: "#cf1322" } }}
              suffix={<ArrowDownOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Text type="secondary">Savings Goal</Text>
            <Progress
              percent={walletSummary.savingsGoalPercent}
              style={{ marginTop: 12 }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card
            title="Linked Accounts"
            variant="borderless"
            extra={
              account !== "all" ? (
                <Button
                  type="link"
                  size="small"
                  onClick={() => updateParams({ account: "all" })}
                  style={{ paddingInline: 0 }}
                >
                  Show all
                </Button>
              ) : null
            }
          >
            <Flex vertical gap={8}>
              {linkedAccountsData.map((acc) => {
                const isSelected = account === acc.name;
                return (
                  <Flex
                    key={acc.name}
                    role="button"
                    tabIndex={0}
                    justify="space-between"
                    align="center"
                    onClick={() => handleAccountCardClick(acc.name)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleAccountCardClick(acc.name);
                      }
                    }}
                    style={{
                      padding: "10px 12px",
                      borderRadius: token.borderRadius,
                      cursor: "pointer",
                      border: `1px solid ${
                        isSelected
                          ? token.colorPrimaryBorder
                          : token.colorBorderSecondary
                      }`,
                      backgroundColor: isSelected
                        ? token.colorPrimaryBg
                        : "transparent",
                    }}
                  >
                    <div>
                      <Text strong>{acc.name}</Text>
                      <div>
                        <Text type="secondary">{acc.accountNumber}</Text>
                      </div>
                    </div>
                    <Tag
                      color={
                        isSelected
                          ? "processing"
                          : acc.isPrimary
                            ? "blue"
                            : undefined
                      }
                      style={{ margin: 0 }}
                    >
                      {isSelected ? "Filtered" : acc.status}
                    </Tag>
                  </Flex>
                );
              })}
            </Flex>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card
            title={`Recent Transactions (${visibleTransactions.length} of ${transactions.length})`}
            variant="borderless"
            extra={
              <Space size={8} wrap>
                <Input.Search
                  placeholder="Search description..."
                  allowClear
                  size="small"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{ width: 180 }}
                />
                <Select<SortOption>
                  size="small"
                  value={sortBy}
                  onChange={setSortBy}
                  style={{ width: 145 }}
                  options={[
                    { value: "date-desc", label: "Newest first" },
                    { value: "date-asc", label: "Oldest first" },
                    { value: "amount-desc", label: "Highest amount" },
                    { value: "amount-asc", label: "Lowest amount" },
                  ]}
                />
              </Space>
            }
          >
            <Table
              columns={columns}
              dataSource={visibleTransactions}
              pagination={false}
              size="small"
              locale={{
                emptyText: (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No transactions match the selected filters"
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
        </Col>
      </Row>

      <AddFundsModal
        open={addFundsOpen}
        defaultAccount={defaultDepositAccount}
        onCancel={() => setAddFundsOpen(false)}
        onAdd={handleAddFunds}
      />
    </div>
  );
}
