"use client";

import React from "react";
import {
  Button,
  Card,
  Col,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  type TableColumnsType,
} from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";
import {
  monthlyReportsData,
  reportsSummary,
  reportYearOptions,
  type MonthlyReportItem,
} from "@/data/dashboardData";

const columns: TableColumnsType<MonthlyReportItem> = [
  { title: "Month", dataIndex: "month", key: "month" },
  { title: "Income", dataIndex: "income", key: "income" },
  { title: "Expenses", dataIndex: "expenses", key: "expenses" },
  { title: "Net Savings", dataIndex: "net", key: "net" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: MonthlyReportItem["status"]) => (
      <Tag color={status === "Current" ? "blue" : "default"}>{status}</Tag>
    ),
  },
];

export default function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Monthly income vs. expense summaries and exports"
        extra={
          <Space>
            <Select
              defaultValue="2026"
              style={{ width: 110 }}
              options={reportYearOptions}
            />
            <Button type="primary" icon={<DownloadOutlined />}>
              Export CSV
            </Button>
          </Space>
        }
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title="Q4 Net Savings"
              value={reportsSummary.q4NetSavings}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title="Savings Rate"
              value={reportsSummary.savingsRate}
              precision={1}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic
              title="Estimated Tax Reserve"
              value={reportsSummary.estimatedTaxReserve}
              precision={2}
              prefix="$"
            />
          </Card>
        </Col>
      </Row>

      <Card title="Monthly Statements" variant="borderless">
        <Table
          columns={columns}
          dataSource={monthlyReportsData}
          pagination={false}
        />
      </Card>
    </div>
  );
}
