import React from 'react'
import { PieChart, Pie, Tooltip } from 'recharts'

const COLORS = ['#4f46e5','#06b6d4','#f97316','#ef4444','#a78bfa','#10b981']

export default function SummaryChart({ data }){
  const grouped = {}
  data.forEach(d => { grouped[d.category] = (grouped[d.category]||0) + Number(d.amount) })
  const chartData = Object.keys(grouped).map((k,i)=>({ name: k, value: grouped[k], fill: COLORS[i%COLORS.length] }))

  return (
    <div className="flex items-center gap-6">
      <div className="flex-1">
        <h3 className="text-lg font-semibold">Spending by Category</h3>
        <p className="text-sm text-gray-500">This month</p>
      </div>
      <div style={{ width: 200, height: 150 }}>
        <PieChart width={200} height={150}>
          <Pie data={chartData} dataKey="value" cx={100} cy={75} outerRadius={60} label />
          <Tooltip />
        </PieChart>
      </div>
    </div>
  )
}
