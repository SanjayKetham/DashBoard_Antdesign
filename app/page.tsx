
import EarningCards from '@/components/EarningCards'
import { Col, Row } from 'antd';
import Youtube from '@/components/Youtube';
import Website from '@/components/Website';
import LazyLastEarnings from '@/components/LazyLastEarnings';
import React from 'react'

export default function Home() {
  return (
    <div>
      <EarningCards />
      <Row style={{ marginBottom: 16 }} gutter={16}>
        <Col span={12}><Youtube /></Col>
        <Col span={12}><Website /></Col>
      </Row>

      <LazyLastEarnings />
    </div>
  );
}
