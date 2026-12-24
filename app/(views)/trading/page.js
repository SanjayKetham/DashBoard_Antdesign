"use client";

import React from "react";
import { Button, Card, Col, Row, Statistic, Table, Tag } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";

const positions = [
  { key: "1", symbol: "AAPL", name: "Apple Inc.", shares: 12, price: "$228.40", change: "+1.8%", value: "$2,740.80" },
  { key: "2", symbol: "NVDA", name: "NVIDIA Corp.", shares: 15, price: "$138.20", change: "+3.2%", value: "$2,073.00" },
  { key: "3", symbol: "MSFT", name: "Microsoft", shares: 6, price: "$436.10", change: "-0.4%", value: "$2,616.60" },
];

const columns = [
  { title: "Symbol", dataIndex: "symbol", key: "symbol", render: (s) => <strong>{s}</strong> },
  { title: "Asset", dataIndex: "name", key: "name" },
  { title: "Shares", dataIndex: "shares", key: "shares" },
  { title: "Price", dataIndex: "price", key: "price" },
  {
    title: "24h Change",
    dataIndex: "change",
    key: "change",
    render: (change) => (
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
            <Statistic title="Portfolio Value" value={7430.4} precision={2} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Today's P&L"
              value={142.8}
              precision={2}
              prefix="+$"
              styles={{ content: { color: "#3f8600" } }}
              suffix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic title="Total Return" value={14.6} precision={1} suffix="%" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic title="Open Positions" value={3} />
          </Card>
        </Col>
      </Row>

      <Card title="Holdings" variant="borderless">
        <Table columns={columns} dataSource={positions} pagination={false} />
      </Card>
    </div>
  );
}
