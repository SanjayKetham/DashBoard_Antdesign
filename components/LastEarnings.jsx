"use client"
import React from 'react'
import { Card } from 'antd';
import { Column } from '@ant-design/plots';


const data = [
    {data: '1', value: 38},
    {data: '2', value: 52},
    {data: '3', value: 61},
    {data: '4', value: 145},
    {data: '5', value: 48},
    {data: '6', value: 38},
    {data: '7', value: 38},
    {data: '8', value: 48},
    {data: '9', value: 110},
    {data: '10', value: 120},
    {data: '11', value: 130},
    {data: '12', value: 38},
    {data: '13', value: 200},
    {data: '14', value: 100},
    {data: '15', value: 38},
    {data: '16', value: 140},
    {data: '17', value: 70},
    {data: '18', value: 38},
    {data: '19', value: 38},
    {data: '20', value: 100},
    {data: '21', value: 38},
    {data: '22', value: 60},
    {data: '23', value: 50},
    {data: '24', value: 38},
    {data: '25', value: 23},
];

const config = {
    data,
    xField:"data",
    yField:"value",
    height:200,
    marginBottom:0,
};
export default function LastEarnings() {
  return (
    <div>
      <Card title="Earnings in last 28 days">
        <Column {...config}/>
      </Card>
    </div>
  )
}
