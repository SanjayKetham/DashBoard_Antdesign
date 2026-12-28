"use client";

import React from "react";
import {
  Button,
  Card,
  Col,
  Row,
  Statistic,
  Table,
  Tag,
  type TableColumnsType,
} from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import {
  tradingPositionsData,
  tradingSummary,
  type TradingPositionItem,
} from "@/data/dashboardData";

const columns: TableColumnsType<TradingPositionItem> = [
  {
    title: "Symbol",
    dataIndex: "symbol",
    key: "symbol",
    render: (symbol: string) => <strong>{symbol}</strong>,
  },
  { title: "Asset", dataIndex: "name", key: "name" },
  { title: "Shares", dataIndex: "shares", key: "shares" },
  { title: "Price", dataIndex: "price", key: "price" },
  {
    title: "24h Change",
    dataIndex: "change",
    key: "change",
    render: (change: string) => (
      <Tag color={change.startsWith("+") ? "green" : "red"}>{change}</Tag>
    ),
  },
  { title: "Market Value", dataIndex: "value", key: "value", align: "right" },
];

export default function TradingPage() {
  return (
    <div>
      <PageHeader
        title="Trading"
        subtitle="Portfolio overview, open positions, and daily performance"
        extra={<Button type="primary">New Order</Button>}
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Portfolio Value"
              value={tradingSummary.portfolioValue}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Today's P&L"
              value={tradingSummary.todaysPnl}
              precision={2}
              prefix="+$"
              styles={{ content: { color: "#3f8600" } }}
              suffix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Total Return"
              value={tradingSummary.totalReturn}
              precision={1}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Open Positions"
              value={tradingSummary.openPositions}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Holdings" variant="borderless">
        <Table
          columns={columns}
          dataSource={tradingPositionsData}
          pagination={false}
        />
      </Card>
    </div>
  );
}
