"use client";

import { useMemo } from "react";
import { Rows3, Columns3, Hash, TrendingUp } from "lucide-react";

interface StatsOverviewProps {
  data: Record<string, unknown>[];
  headers: string[];
}

export function StatsOverview({ data, headers }: StatsOverviewProps) {
  const stats = useMemo(() => {
    const numericCols = headers.filter((h) =>
      data.slice(0, 50).some((row) => !isNaN(Number(row[h])) && row[h] !== "")
    );

    const numericStats = numericCols.map((col) => {
      const values = data
        .map((row) => Number(row[col]))
        .filter((v) => !isNaN(v));
      const sum = values.reduce((a, b) => a + b, 0);
      const avg = sum / values.length;
      const min = Math.min(...values);
      const max = Math.max(...values);
      return { col, avg: avg.toFixed(2), min, max };
    });

    const nullCounts = headers.map((h) => ({
      col: h,
      nulls: data.filter(
        (row) => row[h] === "" || row[h] === null || row[h] === undefined
      ).length,
    }));

    return { numericCols: numericCols.length, numericStats, nullCounts };
  }, [data, headers]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="card flex items-center gap-4">
        <div className="p-3 bg-blue-600/20 text-blue-400 rounded-lg">
          <Rows3 className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-dark-100">
            {data.length.toLocaleString()}
          </p>
          <p className="text-sm text-dark-400">Total Rows</p>
        </div>
      </div>

      <div className="card flex items-center gap-4">
        <div className="p-3 bg-green-600/20 text-green-400 rounded-lg">
          <Columns3 className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-dark-100">{headers.length}</p>
          <p className="text-sm text-dark-400">Columns</p>
        </div>
      </div>

      <div className="card flex items-center gap-4">
        <div className="p-3 bg-purple-600/20 text-purple-400 rounded-lg">
          <Hash className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-dark-100">
            {stats.numericCols}
          </p>
          <p className="text-sm text-dark-400">Numeric Columns</p>
        </div>
      </div>

      <div className="card flex items-center gap-4">
        <div className="p-3 bg-amber-600/20 text-amber-400 rounded-lg">
          <TrendingUp className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-dark-100">
            {stats.numericStats.length > 0
              ? stats.numericStats[0].col
              : "N/A"}
          </p>
          <p className="text-sm text-dark-400">Top Numeric Column</p>
        </div>
      </div>
    </div>
  );
}
