import React from 'react';
import { Metric } from './Metric';

interface StatsProps {
  data: Array<{ label: string; value: string | number; }>;
}

const Stats: React.FC<StatsProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {data.map((stat, index) => (
        <Metric key={index} label={stat.label} value={stat.value} />
      ))}
    </div>
  );
};

export default Stats;