"use client";

import React, { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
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
import { CloseCircleOutlined, PlusOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import {
  expenseCategoriesData,
  recentExpensesData,
  walletRangeReferenceDate,
  type ExpenseCategoryKey,
  type ExpenseItem,
} from "@/data/dashboardData";

const { Text } = Typography;

type ExpenseRange = "7d" | "30d" | "90d" | "all";
type ExpenseCategoryFilter = "all" | ExpenseCategoryKey;
type ExpenseSortOption =
  | "date-desc"
  | "date-asc"
  | "amount-desc"
  | "amount-asc";

const VALID_RANGES: ExpenseRange[] = ["7d", "30d", "90d", "all"];
const VALID_CATEGORIES: ExpenseCategoryFilter[] = [
  "all",
  ...expenseCategoriesData.map((c) => c.key),
];

const RANGE_DAYS: Record<Exclude<ExpenseRange, "all">, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
};

const RANGE_LABELS: Record<ExpenseRange, string> = {
  "7d": "Last 7 Days",
  "30d": "Last 30 Days",
  "90d": "Last 90 Days",
  all: "All Time",
};

const REFERENCE_TIME_MS = Date.parse(`${walletRangeReferenceDate}T00:00:00Z`);
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function parseRange(raw: string | null): ExpenseRange {
  return raw && VALID_RANGES.includes(raw as ExpenseRange)
    ? (raw as ExpenseRange)
    : "30d";
}

function parseCategory(raw: string | null): ExpenseCategoryFilter {
  return raw && VALID_CATEGORIES.includes(raw as ExpenseCategoryFilter)
    ? (raw as ExpenseCategoryFilter)
    : "all";
}

function isWithinRange(isoDate: string, range: ExpenseRange): boolean {
  if (range === "all") return true;
  const txTimeMs = Date.parse(`${isoDate}T00:00:00Z`);
  const diffDays = (REFERENCE_TIME_MS - txTimeMs) / MS_PER_DAY;
  return diffDays >= 0 && diffDays <= RANGE_DAYS[range];
}

const columns: TableColumnsType<ExpenseItem> = [
  { title: "Item", dataIndex: "item", key: "item" },
  {
    title: "Category",
    dataIndex: "category",
    key: "category",
    render: (cat: ExpenseCategoryKey) => <Tag>{cat}</Tag>,
  },
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Amount", dataIndex: "amount", key: "amount", align: "right" },
];

/**
 * Expenses overview with URL-persisted range & category filters,
 * clickable Category Budget bars, dynamic KPIs, and local search/sort.
 */
export default function ExpensesDashboard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { token } = theme.useToken();

  const range = parseRange(searchParams.get("range"));
  const category = parseCategory(searchParams.get("category"));
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<ExpenseSortOption>("date-desc");

  const updateParams = (updates: {
    range?: ExpenseRange;
    category?: ExpenseCategoryFilter;
  }) => {
    const next = new URLSearchParams(searchParams.toString());

    if (updates.range !== undefined) {
      if (updates.range === "30d") next.delete("range");
      else next.set("range", updates.range);
    }

    if (updates.category !== undefined) {
      if (updates.category === "all") next.delete("category");
      else next.set("category", updates.category);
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

  const hasActiveGlobalFilters = range !== "30d" || category !== "all";

  const rangeExpenses = useMemo(
    () => recentExpensesData.filter((item) => isWithinRange(item.isoDate, range)),
    [range]
  );

  const categorySpendMap = useMemo(() => {
    const map: Record<ExpenseCategoryKey, number> = {
      Housing: 0,
      Food: 0,
      Subscriptions: 0,
      Travel: 0,
    };
    for (const item of rangeExpenses) {
      map[item.category] += item.amountValue;
    }
    return map;
  }, [rangeExpenses]);

  const globalFilteredExpenses = useMemo(() => {
    return category === "all"
      ? rangeExpenses
      : rangeExpenses.filter((item) => item.category === category);
  }, [rangeExpenses, category]);

  const { totalSpent, budgetTotal, topCategory } = useMemo(() => {
    const spent = globalFilteredExpenses.reduce(
      (sum, item) => sum + item.amountValue,
      0
    );
    const budget =
      category === "all"
        ? expenseCategoriesData.reduce((sum, cat) => sum + cat.budget, 0)
        : expenseCategoriesData.find((cat) => cat.key === category)?.budget ??
          0;

    const totals = new Map<ExpenseCategoryKey, number>();
    for (const item of globalFilteredExpenses) {
      totals.set(item.category, (totals.get(item.category) ?? 0) + item.amountValue);
    }

    let top: string = "—";
    let topAmount = 0;
    for (const [cat, amount] of totals.entries()) {
      if (amount > topAmount) {
        topAmount = amount;
        top = cat;
      }
    }

    return { totalSpent: spent, budgetTotal: budget, topCategory: top };
  }, [globalFilteredExpenses, category]);

  const visibleExpenses = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? globalFilteredExpenses.filter((item) =>
          item.item.toLowerCase().includes(normalized)
        )
      : globalFilteredExpenses;

    return [...filtered].sort((a, b) => {
      if (sortBy === "date-asc") return a.isoDate.localeCompare(b.isoDate);
      if (sortBy === "amount-desc") return b.amountValue - a.amountValue;
      if (sortBy === "amount-asc") return a.amountValue - b.amountValue;
      return b.isoDate.localeCompare(a.isoDate);
    });
  }, [globalFilteredExpenses, query, sortBy]);

  const handleCategoryClick = (key: ExpenseCategoryKey) => {
    updateParams({ category: category === key ? "all" : key });
  };

  const budgetRemaining = Math.max(budgetTotal - totalSpent, 0);

  return (
    <div>
      <PageHeader
        title="Expenses"
        subtitle="Monitor monthly budgets and spending categories"
        extra={
          <Space wrap size={8}>
            <div style={{ width: 204, flexShrink: 0 }}>
              <Segmented<ExpenseRange>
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
            <Select<ExpenseCategoryFilter>
              value={category}
              onChange={(val) => updateParams({ category: val })}
              style={{ width: 165, flexShrink: 0 }}
              options={[
                { label: "All Categories", value: "all" },
                ...expenseCategoriesData.map((cat) => ({
                  label: cat.key,
                  value: cat.key,
                })),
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
            <Button type="primary" icon={<PlusOutlined />}>
              Log Expense
            </Button>
          </Space>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title={`Total Spent (${RANGE_LABELS[range]})`}
              value={totalSpent}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title={
                category === "all"
                  ? "Budget Remaining"
                  : `${category} Budget Remaining`
              }
              value={budgetRemaining}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic title="Top Category" value={topCategory} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={10}>
          <Card
            title="Category Budgets"
            variant="borderless"
            extra={
              category !== "all" ? (
                <Button
                  type="link"
                  size="small"
                  onClick={() => updateParams({ category: "all" })}
                  style={{ paddingInline: 0 }}
                >
                  Show all
                </Button>
              ) : null
            }
          >
            <Flex vertical gap={10}>
              {expenseCategoriesData.map((cat) => {
                const spent = categorySpendMap[cat.key];
                const isSelected = category === cat.key;
                const percent = Math.min(
                  Math.round((spent / cat.budget) * 100),
                  100
                );
                return (
                  <div
                    key={cat.key}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleCategoryClick(cat.key)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleCategoryClick(cat.key);
                      }
                    }}
                    style={{
                      padding: "8px 10px",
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
                    <Flex justify="space-between" align="center">
                      <Text strong={isSelected}>{cat.name}</Text>
                      <Text type="secondary">
                        ${spent.toFixed(2)} / ${cat.budget}
                      </Text>
                    </Flex>
                    <Progress
                      percent={percent}
                      strokeColor={cat.color}
                      showInfo={false}
                      size="small"
                      style={{ marginBottom: 0 }}
                    />
                  </div>
                );
              })}
            </Flex>
          </Card>
        </Col>

        <Col xs={24} lg={14}>
          <Card
            title={`Recent Expenses (${visibleExpenses.length} of ${recentExpensesData.length})`}
            variant="borderless"
            extra={
              <Space size={8} wrap>
                <Input.Search
                  placeholder="Search item..."
                  allowClear
                  size="small"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{ width: 170 }}
                />
                <Select<ExpenseSortOption>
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
              dataSource={visibleExpenses}
              pagination={false}
              size="small"
              locale={{
                emptyText: (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No expenses match the selected filters"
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
    </div>
  );
}
