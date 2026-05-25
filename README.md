# AI Data Analyst

AI-powered CSV analysis, data visualization, and insights generation built with Next.js 14.

## Features

- 📁 **CSV Upload** - Drag and drop or click to upload CSV files
- 📊 **Data Preview** - Sortable table with pagination
- 📈 **Visualizations** - Bar, Line, Area, Pie, and Scatter charts
- 🤖 **AI Analysis** - Ask questions about your data in natural language
- 📉 **Statistics Overview** - Quick stats for numeric columns
- 🎨 **Dark Theme** - Beautiful dark mode UI
- 📥 **Export** - Download analyzed data as CSV

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS (dark theme)
- **Charts**: Recharts
- **CSV Parsing**: PapaParse
- **AI**: OpenAI-compatible API (Mimo-V2.5-Pro)
- **Markdown**: react-markdown
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and configure your API settings

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | Your API key |
| `OPENAI_BASE_URL` | API base URL |
| `OPENAI_MODEL` | Model name to use |

## Usage

1. Upload a CSV file using the drag-and-drop area
2. View data statistics and preview in the table
3. Ask questions about your data in natural language
4. View AI-generated insights and chart recommendations
5. Explore different chart types and axis configurations
