"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import type { UrgenceSnapshot } from "@quebec-urgences/shared";
import { CRITICAL_OCCUPATION_THRESHOLD, HIGH_OCCUPATION_THRESHOLD } from "@quebec-urgences/shared";

interface Props {
  data: UrgenceSnapshot[];
}

export function TrendChart({ data }: Props) {
  if (data.length === 0) {
    return <p className="text-sm text-muted">Aucune donnée disponible.</p>;
  }

  const chartData = data.map((s) => ({
    time: new Date(s.timestamp).toLocaleString("fr-CA", {
      timeZone: "America/Toronto",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    taux: s.taux_occupation,
    patients: s.nb_patients_civieres,
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 4, right: 8, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 11, fill: "var(--faint)" }}
            interval="preserveStartEnd"
            minTickGap={24}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--faint)" }}
            unit="%"
            width={44}
            domain={[0, "auto"]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--line)",
              borderRadius: 8,
              color: "var(--fg)",
              fontSize: 12,
            }}
            formatter={(value) => [`${Number(value).toFixed(1)}%`, "Taux d'occupation"]}
          />
          <ReferenceLine
            y={CRITICAL_OCCUPATION_THRESHOLD}
            stroke="var(--crit-fill)"
            strokeDasharray="4 4"
            label={{ value: "100%", fill: "var(--crit)", fontSize: 10 }}
          />
          <ReferenceLine
            y={HIGH_OCCUPATION_THRESHOLD}
            stroke="var(--warn-fill)"
            strokeDasharray="4 4"
            label={{ value: "80%", fill: "var(--warn)", fontSize: 10 }}
          />
          <Line
            type="monotone"
            dataKey="taux"
            stroke="var(--link)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "var(--link)" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
