import React from 'react';
import { PieChart, Pie, Tooltip, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#845EC2', '#D65DB1'];

function AllocationPieChart({ allocation }) {
  if (!allocation) return null;

  const data = Object.entries(allocation).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="chart-wrapper">
        <PieChart width={400} height={400}>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={150} fill="#8884d8" label>
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
     </div>
  );
}

export default AllocationPieChart;
