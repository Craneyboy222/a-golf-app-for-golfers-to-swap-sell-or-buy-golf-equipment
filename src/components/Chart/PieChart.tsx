import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import 'tailwindcss/tailwind.css';

Chart.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  data: { labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[] };
  title: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, title }) => {
  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-4 text-center">{title}</h2>
      <Pie
        data={data}
        options={{
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
            title: {
              display: true,
              text: title,
            },
          },
        }}
        role="img"
        aria-label={title}
      />
    </div>
  );
};

export default PieChart;
