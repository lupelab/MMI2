'use client';

import {
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

type Props = {
  labels: string[];
  values: number[];
  benchmark?: number[];
};

export function RadarChart({ labels, values, benchmark }: Props) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Tu empresa',
        data: values,
        borderColor: 'rgb(30, 64, 175)',
        backgroundColor: 'rgba(30, 64, 175, 0.18)',
        borderWidth: 2
      },
      ...(benchmark && benchmark.some(Boolean)
        ? [
            {
              label: 'Promedio',
              data: benchmark,
              borderColor: 'rgb(107, 114, 128)',
              backgroundColor: 'rgba(107, 114, 128, 0.12)',
              borderWidth: 2
            }
          ]
        : [])
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        suggestedMin: 0,
        suggestedMax: 4,
        ticks: {
          stepSize: 1,
          backdropColor: 'transparent'
        }
      }
    },
    plugins: {
      legend: {
        position: 'bottom' as const
      }
    }
  };

  return (
    <div style={{ height: 360 }}>
      <Radar data={data} options={options} />
    </div>
  );
}
