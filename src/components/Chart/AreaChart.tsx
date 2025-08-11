import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart, LineElement, PointElement, LinearScale, Title, Tooltip, Legend } from 'chart.js';
import 'tailwindcss/tailwind.css';

Chart.register(LineElement, PointElement, LinearScale, Title, Tooltip, Legend);

interface AreaChartProps {
  data: { labels: string[]; datasets: { label: string; data: number[]; fill: boolean; borderColor: string; backgroundColor: string; }[] };
  title: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, title }) => {
  return (
    <div className="w-full max-w-xl mx-auto">
      <h2 className="text-lg font-bold mb-4 text-center">{title}</h2>
      <Line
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
          scales: {
            x: {
              title: {
                display: true,
                text: 'Time',
              }
            },
            y: {
              title: {
                display: true,
                text: 'Value',
              }
            }
          }
        }}
        role="img"
        aria-label={title}
      />
    </div>
  );
};

export default AreaChart;
