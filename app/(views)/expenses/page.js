"use client";

import React from "react";
import { Button, Card, Col, Flex, Progress, Row, Statistic, Table, Tag, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";

const { Text } = Typography;

const categories = [
  { name: "Housing & Utilities", spent: 850, budget: 1000, color: "#1677ff" },
  { name: "Food & Dining", spent: 340, budget: 500, color: "#52c41a" },
  { name: "Subscriptions", spent: 120, budget: 150, color: "#faad14" },
  { name: "Travel", spent: 210, budget: 400, color: "#722ed1" },
];

const expenses = [
  { key: "1", item: "Apartment Rent", category: "Housing", date: "Dec 01", amount: "$850.00" },
  { key: "2", item: "Grocery Market", category: "Food", date: "Dec 14", amount: "$112.40" },
  { key: "3", item: "Figma & Cloud Tools", category: "Subscriptions", date: "Dec 18", amount: "$45.00" },
];

const columns = [
  { title: "Item", dataIndex: "item", key: "item" },
  {
    title: "Category",
    dataIndex: "category",
    key: "category",
    render: (cat) => <Tag>{cat}</Tag>,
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
            <Statistic title="Total Spent (Dec)" value={1520} precision={2} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic title="Budget Remaining" value={530} precision={2} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic title="Top Category" value="Housing" />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={10}>
          <Card title="Category Budgets" variant="borderless">
            <Flex vertical gap={16}>
              {categories.map((cat) => (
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
            <Table columns={columns} dataSource={expenses} pagination={false} size="small" />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
