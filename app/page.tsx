"use client";

import { useState, useCallback } from "react";
import Papa from "papaparse";
import {
  Upload,
  BarChart3,
  MessageSquare,
  Table2,
  Sparkles,
  Download,
  RefreshCw,
} from "lucide-react";
import { FileUpload } from "@/components/FileUpload";
import { DataPreview } from "@/components/DataPreview";
import { ChartDisplay } from "@/components/ChartDisplay";
import { AnalysisChat } from "@/components/AnalysisChat";
import { StatsOverview } from "@/components/StatsOverview";

interface ParsedData {
  data: Record<string, unknown>[];
  headers: string[];
  fileName: string;
}

interface AnalysisResult {
  analysis: string;
  chartConfig?: {
    chartType: string;
    xKey: string;
    yKey: string;
    title: string;
    description: string;
  };
  timestamp: string;
}

export default function Home() {
  const [parsedData, setParsedData] = useState<ParsedData | null>(null);
  const [activeTab, setActiveTab] = useState<"preview" | "chart" | "chat">("preview");
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [question, setQuestion] = useState("");

  const handleFileUpload = useCallback((file: File) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || [];
        setParsedData({
          data: results.data as Record<string, unknown>[],
          headers,
          fileName: file.name,
        });
        setActiveTab("preview");
      },
      error: (error) => {
        console.error("Parse error:", error);
      },
    });
  }, []);

  const handleAnalyze = async () => {
    if (!parsedData || !question.trim()) return;

    setIsLoading(true);
    try {
      const csvData = Papa.unparse(parsedData.data.slice(0, 100));
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          csvData,
          question: question.trim(),
          columns: parsedData.headers,
        }),
      });

      if (!response.ok) throw new Error("Analysis failed");

      const result = await response.json();
      setAnalysisResults((prev) => [result, ...prev]);
      setActiveTab("chat");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    if (!parsedData) return;
    const csv = Papa.unparse(parsedData.data);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analyzed_${parsedData.fileName}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: "preview" as const, label: "Data Preview", icon: Table2 },
    { id: "chart" as const, label: "Visualization", icon: BarChart3 },
    { id: "chat" as const, label: "AI Analysis", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold text-dark-100">
            AI Data Analyst
          </h1>
        </div>
        <p className="text-dark-400">
          Upload CSV files, visualize data, and get AI-powered insights
        </p>
      </header>

      <main className="max-w-7xl mx-auto space-y-6">
        {/* Upload Section */}
        {!parsedData ? (
          <FileUpload onUpload={handleFileUpload} />
        ) : (
          <>
            {/* File Info & Actions */}
            <div className="card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600/20 text-green-400 rounded-lg">
                  <Table2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium text-dark-100">
                    {parsedData.fileName}
                  </h3>
                  <p className="text-sm text-dark-400">
                    {parsedData.data.length} rows × {parsedData.headers.length}{" "}
                    columns
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={handleExport} className="btn-primary flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
                <button
                  onClick={() => setParsedData(null)}
                  className="btn-primary bg-dark-700 hover:bg-dark-600 flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  New File
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <StatsOverview data={parsedData.data} headers={parsedData.headers} />

            {/* Question Input */}
            <div className="card">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                  placeholder="Ask a question about your data..."
                  className="input-field flex-1"
                  disabled={isLoading}
                />
                <button
                  onClick={handleAnalyze}
                  disabled={isLoading || !question.trim()}
                  className="btn-primary flex items-center justify-center gap-2 min-w-[120px]"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  {isLoading ? "Analyzing..." : "Analyze"}
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-dark-800 rounded-lg w-fit">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-dark-600 text-dark-100"
                      : "text-dark-400 hover:text-dark-200"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              {activeTab === "preview" && (
                <DataPreview
                  data={parsedData.data}
                  headers={parsedData.headers}
                />
              )}
              {activeTab === "chart" && (
                <ChartDisplay
                  data={parsedData.data}
                  headers={parsedData.headers}
                  chartConfig={
                    analysisResults[0]?.chartConfig || null
                  }
                />
              )}
              {activeTab === "chat" && (
                <AnalysisChat results={analysisResults} />
              )}
            </div>
          </>
        )}
      </main>

      <footer className="max-w-7xl mx-auto mt-12 py-4 text-center text-dark-500 text-sm">
        Powered by AI • Built with Next.js 14
      </footer>
    </div>
  );
}
