// components/ui/FileDownloadItem.tsx
import React from "react";

interface FileDownloadItemProps {
  fileName: string;
  onDownload: () => void;
}

export const FileDownloadItem = ({
  fileName,
  onDownload,
}: FileDownloadItemProps) => (
  <div className="flex items-center gap-2 bg-[#BFD4E9] p-4 rounded-md text-sm text-[#14235C]">
    <img src="/public/file.svg" alt="pdf" className="w-6 h-6" />
    <span>{fileName}</span>
    <img
      src="/public/Download.svg"
      alt="Download"
      className="w-5 h-5 ml-auto cursor-pointer"
      onClick={onDownload}
    />
  </div>
);