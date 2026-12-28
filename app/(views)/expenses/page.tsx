"use client";

import React from "react";
import {
  Button,
  Card,
  Col,
  Flex,
  Progress,
  Row,
  Statistic,
  Table,
  Tag,
  Typography,
  type TableColumnsType,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import {
  expenseCategoriesData,
  expensesSummary,
  recentExpensesData,
  type ExpenseItem,
} from "@/data/dashboardData";

const { Text } = Typography;

const columns: TableColumnsType<ExpenseItem> = [
  { title: "Item", dataIndex: "item", key: "item" },
  {
    title: "Category",
    dataIndex: "category",
    key: "category",
    render: (cat: string) => <Tag>{cat}</Tag>,
  },
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Amount", dataIndex: "amount", key: "amount", align: "right" },
];

export default function ExpensesPage() {
  return (
    <div>
      <PageHeader
        title="Expenses"
        subtitle="Monitor monthly budgets and spending categories"
        extra={
          <Button type="primary" icon={<PlusOutlined />}>
            Log Expense
          </Button>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title="Total Spent (Dec)"
              value={expensesSummary.totalSpent}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title="Budget Remaining"
              value={expensesSummary.budgetRemaining}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic title="Top Category" value={expensesSummary.topCategory} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={10}>
          <Card title="Category Budgets" variant="borderless">
            <Flex vertical gap={16}>
              {expenseCategoriesData.map((cat) => (
                <div key={cat.name}>
                  <Flex justify="space-between">
                    <Text>{cat.name}</Text>
                    <Text type="secondary">
                      ${cat.spent} / ${cat.budget}
                    </Text>
                  </Flex>
                  <Progress
                    percent={Math.round((cat.spent / cat.budget) * 100)}
                    strokeColor={cat.color}
                    showInfo={false}
                    size="small"
                  />
                </div>
              ))}
            </Flex>
          </Card>
        </Col>

        <Col xs={24} lg={14}>
          <Card title="Recent Expenses" variant="borderless">
            <Table
              columns={columns}
              dataSource={recentExpensesData}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
