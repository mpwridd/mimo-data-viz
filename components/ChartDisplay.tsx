"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { BarChart3, TrendingUp, PieChartIcon, Activity } from "lucide-react";

interface ChartDisplayProps {
  data: Record<string, unknown>[];
  headers: string[];
  chartConfig: {
    chartType: string;
    xKey: string;
    yKey: string;
    title: string;
    description: string;
  } | null;
}

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#F97316",
];

export function ChartDisplay({ data, headers, chartConfig }: ChartDisplayProps) {
  const numericHeaders = useMemo(() => {
    return headers.filter((h) =>
      data.slice(0, 20).some((row) => !isNaN(Number(row[h])))
    );
  }, [data, headers]);

  const [chartType, setChartType] = useState(
    chartConfig?.chartType || "bar"
  );
  const [xKey, setXKey] = useState(
    chartConfig?.xKey || headers[0] || ""
  );
  const [yKey, setYKey] = useState(
    chartConfig?.yKey || numericHeaders[0] || headers[1] || ""
  );

  const chartData = useMemo(() => {
    return data.slice(0, 50).map((row) => ({
      ...row,
      [yKey]: Number(row[yKey]) || 0,
    }));
  }, [data, yKey]);

  const chartTypes = [
    { id: "bar", label: "Bar", icon: BarChart3 },
    { id: "line", label: "Line", icon: TrendingUp },
    { id: "area", label: "Area", icon: Activity },
    { id: "pie", label: "Pie", icon: PieChartIcon },
    { id: "scatter", label: "Scatter", icon: BarChart3 },
  ];

  const renderChart = () => {
    const commonProps = {
      data: chartData,
      margin: { top: 5, right: 30, left: 20, bottom: 5 },
    };

    switch (chartType) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#40414f" />
              <XAxis dataKey={xKey} tick={{ fill: "#acacbe" }} />
              <YAxis tick={{ fill: "#acacbe" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#343541",
                  border: "1px solid #565869",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey={yKey} fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case "line":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#40414f" />
              <XAxis dataKey={xKey} tick={{ fill: "#acacbe" }} />
              <YAxis tick={{ fill: "#acacbe" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#343541",
                  border: "1px solid #565869",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey={yKey}
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case "area":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#40414f" />
              <XAxis dataKey={xKey} tick={{ fill: "#acacbe" }} />
              <YAxis tick={{ fill: "#acacbe" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#343541",
                  border: "1px solid #565869",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey={yKey}
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case "pie":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={chartData.slice(0, 10)}
                dataKey={yKey}
                nameKey={xKey}
                cx="50%"
                cy="50%"
                outerRadius={150}
                label
              >
                {chartData.slice(0, 10).map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#343541",
                  border: "1px solid #565869",
                  borderRadius: "8px",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case "scatter":
        return (
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#40414f" />
              <XAxis dataKey={xKey} tick={{ fill: "#acacbe" }} />
              <YAxis dataKey={yKey} tick={{ fill: "#acacbe" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#343541",
                  border: "1px solid #565869",
                  borderRadius: "8px",
                }}
              />
              <Scatter data={chartData} fill="#3B82F6" />
            </ScatterChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {chartConfig && (
        <div className="card bg-blue-600/10 border-blue-500/30">
          <p className="text-sm text-blue-300">
            <span className="font-medium">AI Suggestion:</span>{" "}
            {chartConfig.description}
          </p>
        </div>
      )}

      <div className="card">
        <div className="flex flex-wrap gap-4 mb-6">
          {/* Chart Type Selector */}
          <div>
            <label className="text-sm text-dark-400 mb-1 block">
              Chart Type
            </label>
            <div className="flex gap-1 p-1 bg-dark-700 rounded-lg">
              {chartTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setChartType(type.id)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded text-sm ${
                    chartType === type.id
                      ? "bg-blue-600 text-white"
                      : "text-dark-400 hover:text-dark-200"
                  }`}
                >
                  <type.icon className="w-3 h-3" />
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* X Axis Selector */}
          <div>
            <label className="text-sm text-dark-400 mb-1 block">
              X Axis
            </label>
            <select
              value={xKey}
              onChange={(e) => setXKey(e.target.value)}
              className="input-field text-sm"
            >
              {headers.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>

          {/* Y Axis Selector */}
          <div>
            <label className="text-sm text-dark-400 mb-1 block">
              Y Axis
            </label>
            <select
              value={yKey}
              onChange={(e) => setYKey(e.target.value)}
              className="input-field text-sm"
            >
              {headers.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-dark-900 rounded-lg p-4">{renderChart()}</div>
      </div>
    </div>
  );
}
