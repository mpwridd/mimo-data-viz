import { NextRequest, NextResponse } from "next/server";
import { analyzeData, generateChartConfig } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { csvData, question, columns } = body;

    if (!csvData || !question) {
      return NextResponse.json(
        { error: "CSV data and question are required" },
        { status: 400 }
      );
    }

    const [analysis, chartConfig] = await Promise.all([
      analyzeData(csvData, question),
      columns ? generateChartConfig(csvData, columns) : null,
    ]);

    return NextResponse.json({
      analysis,
      chartConfig,
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    console.error("Analysis error:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to analyze data";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
