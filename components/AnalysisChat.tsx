"use client";

import { useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Sparkles, Clock, FileText } from "lucide-react";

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

interface AnalysisChatProps {
  results: AnalysisResult[];
}

export function AnalysisChat({ results }: AnalysisChatProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [results]);

  if (results.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-16 text-center">
        <div className="p-4 bg-dark-700 rounded-full mb-4">
          <FileText className="w-8 h-8 text-dark-400" />
        </div>
        <h3 className="text-lg font-medium text-dark-200 mb-2">
          No Analysis Yet
        </h3>
        <p className="text-dark-400 text-sm max-w-md">
          Ask a question about your data above to get AI-powered insights and
          recommendations.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {results.map((result, index) => (
        <div key={index} className="card">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-dark-600">
            <div className="p-1.5 bg-blue-600/20 text-blue-400 rounded">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-dark-200">
              AI Analysis
            </span>
            <span className="text-xs text-dark-500 ml-auto flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(result.timestamp).toLocaleTimeString()}
            </span>
          </div>

          <div className="markdown-content">
            <ReactMarkdown>{result.analysis}</ReactMarkdown>
          </div>

          {result.chartConfig && (
            <div className="mt-4 pt-3 border-t border-dark-600">
              <div className="flex items-center gap-2 text-sm text-dark-400">
                <Sparkles className="w-3 h-3" />
                <span>
                  Recommended chart: {result.chartConfig.chartType} chart (
                  {result.chartConfig.xKey} vs {result.chartConfig.yKey})
                </span>
              </div>
            </div>
          )}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
