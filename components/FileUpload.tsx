"use client";

import { useCallback } from "react";
import { Upload, FileSpreadsheet } from "lucide-react";

interface FileUploadProps {
  onUpload: (file: File) => void;
}

export function FileUpload({ onUpload }: FileUploadProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file && file.name.endsWith(".csv")) {
        onUpload(file);
      }
    },
    [onUpload]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="card border-2 border-dashed border-dark-600 hover:border-blue-500 transition-colors cursor-pointer group"
    >
      <label className="flex flex-col items-center justify-center py-16 cursor-pointer">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileInput}
          className="hidden"
        />
        <div className="p-4 bg-dark-700 rounded-full mb-4 group-hover:bg-blue-600/20 transition-colors">
          <Upload className="w-8 h-8 text-dark-400 group-hover:text-blue-400 transition-colors" />
        </div>
        <h3 className="text-lg font-medium text-dark-200 mb-2">
          Upload your CSV file
        </h3>
        <p className="text-dark-400 text-sm mb-4">
          Drag and drop or click to browse
        </p>
        <div className="flex items-center gap-2 text-xs text-dark-500">
          <FileSpreadsheet className="w-4 h-4" />
          <span>Supports .csv files</span>
        </div>
      </label>
    </div>
  );
}
