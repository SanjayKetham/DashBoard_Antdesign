"use client";

import React from "react";
import { Button, Card, Col, Row, Select, Space, Statistic, Table, Tag } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import PageHeader from "@/components/PageHeader";

const monthlyReports = [
  { key: "1", month: "December 2026", income: "$3,240.00", expenses: "$1,520.00", net: "$1,720.00", status: "Current" },
  { key: "2", month: "November 2026", income: "$2,980.00", expenses: "$1,410.00", net: "$1,570.00", status: "Closed" },
  { key: "3", month: "October 2026", income: "$3,410.00", expenses: "$1,680.00", net: "$1,730.00", status: "Closed" },
];

const columns = [
  { title: "Month", dataIndex: "month", key: "month" },
  { title: "Income", dataIndex: "income", key: "income" },
  { title: "Expenses", dataIndex: "expenses", key: "expenses" },
  { title: "Net Savings", dataIndex: "net", key: "net" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) => <Tag color={status === "Current" ? "blue" : "default"}>{status}</Tag>,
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
              options={[
                { value: "2026", label: "2026" },
                { value: "2025", label: "2025" },
              ]}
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
            <Statistic title="Q4 Net Savings" value={5020} precision={2} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic title="Savings Rate" value={52.1} precision={1} suffix="%" />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card variant="borderless">
            <Statistic title="Estimated Tax Reserve" value={1255} precision={2} prefix="$" />
          </Card>
        </Col>
      </Row>

      <Card title="Monthly Statements" variant="borderless">
        <Table columns={columns} dataSource={monthlyReports} pagination={false} />
      </Card>
    </div>
  );
}
