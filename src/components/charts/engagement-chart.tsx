"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "Mon", views: 12400, likes: 980 },
  { name: "Tue", views: 15600, likes: 1210 },
  { name: "Wed", views: 13200, likes: 1100 },
  { name: "Thu", views: 18900, likes: 1540 },
  { name: "Fri", views: 22100, likes: 1860 },
  { name: "Sat", views: 25400, likes: 2310 },
  { name: "Sun", views: 20100, likes: 1750 },
];

export function EngagementChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="#14141422" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#141414" />
          <YAxis tick={{ fontSize: 12 }} stroke="#141414" />
          <Tooltip
            contentStyle={{ border: "2px solid #141414", borderRadius: 0, boxShadow: "3px 3px 0 #141414" }}
          />
          <Bar dataKey="views" fill="#f5d547" stroke="#141414" strokeWidth={2} />
          <Bar dataKey="likes" fill="#8b5cf6" stroke="#141414" strokeWidth={2} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
