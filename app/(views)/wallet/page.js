"use client";

import React from "react";
import { Button, Card, Col, Flex, Progress, Row, Space, Statistic, Table, Tag, Typography } from "antd";
import { ArrowDownOutlined, ArrowUpOutlined, PlusOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";

const { Text } = Typography;

const transactions = [
  { key: "1", title: "YouTube AdSense Payout", date: "Dec 21", type: "Credit", amount: "+$1,234.65" },
  { key: "2", title: "Cloud Hosting", date: "Dec 20", type: "Debit", amount: "-$48.00" },
  { key: "3", title: "Website Sponsorship", date: "Dec 18", type: "Credit", amount: "+$674.43" },
  { key: "4", title: "Software Subscription", date: "Dec 15", type: "Debit", amount: "-$29.00" },
];

const columns = [
  { title: "Description", dataIndex: "title", key: "title" },
  { title: "Date", dataIndex: "date", key: "date" },
  {
    title: "Type",
    dataIndex: "type",
    key: "type",
    render: (type) => <Tag color={type === "Credit" ? "green" : "red"}>{type}</Tag>,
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
            <Statistic title="Available Balance" value={12480.5} precision={2} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Monthly Income"
              value={3240.0}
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
              value={1120.4}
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
            <Progress percent={72} style={{ marginTop: 12 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card title="Linked Accounts" variant="borderless">
            <Flex vertical gap={12}>
              <Flex justify="space-between" align="center">
                <div>
                  <Text strong>Main Checking</Text>
                  <div><Text type="secondary">**** 4821</Text></div>
                </div>
                <Tag color="blue">Primary</Tag>
              </Flex>
              <Flex justify="space-between" align="center">
                <div>
                  <Text strong>High-Yield Savings</Text>
                  <div><Text type="secondary">**** 9014</Text></div>
                </div>
                <Tag>Active</Tag>
              </Flex>
            </Flex>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card title="Recent Transactions" variant="borderless">
            <Table columns={columns} dataSource={transactions} pagination={false} size="small" />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
