"use client";

import React from "react";
import {
  Button,
  Card,
  Col,
  Flex,
  Progress,
  Row,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
  type TableColumnsType,
} from "antd";
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import {
  linkedAccountsData,
  walletSummary,
  walletTransactionsData,
  type WalletTransactionItem,
} from "@/data/dashboardData";

const { Text } = Typography;

const columns: TableColumnsType<WalletTransactionItem> = [
  { title: "Description", dataIndex: "title", key: "title" },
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

export default function WalletPage() {
  return (
    <div>
      <PageHeader
        title="Wallet"
        subtitle="Manage balances, linked accounts, and recent transfers"
        extra={
          <Space>
            <Button icon={<PlusOutlined />} type="primary">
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
              value={walletSummary.availableBalance}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Monthly Income"
              value={walletSummary.monthlyIncome}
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
              title="Monthly Spending"
              value={walletSummary.monthlySpending}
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
          <Card title="Linked Accounts" variant="borderless">
            <Flex vertical gap={12}>
              {linkedAccountsData.map((account) => (
                <Flex
                  key={account.name}
                  justify="space-between"
                  align="center"
                >
                  <div>
                    <Text strong>{account.name}</Text>
                    <div>
                      <Text type="secondary">{account.accountNumber}</Text>
                    </div>
                  </div>
                  <Tag color={account.isPrimary ? "blue" : undefined}>
                    {account.status}
                  </Tag>
                </Flex>
              ))}
            </Flex>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card title="Recent Transactions" variant="borderless">
            <Table
              columns={columns}
              dataSource={walletTransactionsData}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
