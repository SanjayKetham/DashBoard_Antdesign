"use client";

import React from "react";
import { Button, Card, Col, Progress, Row, Statistic, Table, Tag } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";

const loans = [
  { key: "1", name: "Studio Equipment Loan", principal: "$5,000", remaining: "$1,500", rate: "6.5%", progress: 70, status: "On Track" },
  { key: "2", name: "Auto Loan", principal: "$18,000", remaining: "$9,900", rate: "5.2%", progress: 45, status: "On Track" },
  { key: "3", name: "Personal Credit Line", principal: "$3,000", remaining: "$0", rate: "8.0%", progress: 100, status: "Paid Off" },
];

const columns = [
  { title: "Loan", dataIndex: "name", key: "name" },
  { title: "Principal", dataIndex: "principal", key: "principal" },
  { title: "Remaining", dataIndex: "remaining", key: "remaining" },
  { title: "APR", dataIndex: "rate", key: "rate" },
  {
    title: "Repaid",
    dataIndex: "progress",
    key: "progress",
    render: (percent) => <Progress percent={percent} size="small" style={{ width: 120 }} />,
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) => (
      <Tag color={status === "Paid Off" ? "green" : "blue"}>{status}</Tag>
    ),
  },
];

export default function LoansPage() {
  return (
    <div>
      <PageHeader
        title="Loans"
        subtitle="Track active loans, repayment progress, and upcoming EMIs"
        extra={
          <Button type="primary" icon={<PlusOutlined />}>
            Add Loan
          </Button>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic title="Total Borrowed" value={26000} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic title="Remaining Balance" value={11400} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic title="Next EMI Due" value={540} prefix="$" suffix="/ Jan 5" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic title="Active Loans" value={2} />
          </Card>
        </Col>
      </Row>

      <Card title="Loan Accounts" variant="borderless">
        <Table columns={columns} dataSource={loans} pagination={false} />
      </Card>
    </div>
  );
}
