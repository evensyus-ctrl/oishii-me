import React from 'react';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';

const data = [
  { subject: '精神浓度', A: 8, fullMark: 10 },
  { subject: '抗压韧性', A: 4, fullMark: 10 },
  { subject: '社交热量', A: 4, fullMark: 10 },
  { subject: '逻辑纯度', A: 4, fullMark: 10 },
  { subject: '情感甜度', A: 9, fullMark: 10 },
  { subject: '脑洞余韵', A: 8, fullMark: 10 },
];

export function FoodPowerRadar() {
  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
          <PolarGrid stroke="rgba(255, 255, 255, 0.3)" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: 'white', fontSize: 10, fontWeight: 'bold' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
          <Radar
            name="Mike"
            dataKey="A"
            stroke="#ffffff"
            strokeWidth={2}
            fill="#ffffff"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
