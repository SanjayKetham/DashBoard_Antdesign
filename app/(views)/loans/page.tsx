"use client";

import React from "react";
import {
  Button,
  Card,
  Col,
  Progress,
  Row,
  Statistic,
  Table,
  Tag,
  type TableColumnsType,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import { loansData, loansSummary, type LoanItem } from "@/data/dashboardData";

const columns: TableColumnsType<LoanItem> = [
  { title: "Loan", dataIndex: "name", key: "name" },
  { title: "Principal", dataIndex: "principal", key: "principal" },
  { title: "Remaining", dataIndex: "remaining", key: "remaining" },
  { title: "APR", dataIndex: "rate", key: "rate" },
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
            <Statistic
              title="Total Borrowed"
              value={loansSummary.totalBorrowed}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Remaining Balance"
              value={loansSummary.remainingBalance}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic
              title="Next EMI Due"
              value={loansSummary.nextEmiDue}
              prefix="$"
              suffix={loansSummary.nextEmiDate}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Statistic title="Active Loans" value={loansSummary.activeLoans} />
          </Card>
        </Col>
      </Row>

      <Card title="Loan Accounts" variant="borderless">
        <Table columns={columns} dataSource={loansData} pagination={false} />
      </Card>
    </div>
  );
}
