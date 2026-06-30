"use client";

import { RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";

export function RiskScoreCard({ score }: { score: number }) {
  const color = score >= 80 ? "#ff5d5d" : score >= 60 ? "#f2c86d" : "#60d394";
  const data = [{ name: "risk", value: score, fill: color }];

  return (
    <section className="glass-panel rounded-[28px] p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-white/54">Portfolio risk score</div>
          <div className="mt-1 text-3xl font-semibold">{score}/100</div>
        </div>
        <span className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs text-white/60">
          Live mock
        </span>
      </div>
      <div className="relative mt-5 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart innerRadius="72%" outerRadius="96%" data={data} startAngle={210} endAngle={-30}>
            <RadialBar dataKey="value" cornerRadius={12} background={{ fill: "rgba(255,255,255,.08)" }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl font-semibold" style={{ color }}>
              {score}
            </div>
            <div className="text-xs uppercase tracking-[0.22em] text-white/44">Risk</div>
          </div>
        </div>
      </div>
    </section>
  );
}
