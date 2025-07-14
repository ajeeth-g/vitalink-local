
interface FileDownloadItemProps {
  fileName: string;
  onDownload: () => void;
}

export const FileDownloadItem = ({
  fileName,
  onDownload,
}: FileDownloadItemProps) => (
  <div className="flex items-center gap-2 bg-[#BFD4E9] p-2 lg:p-4 rounded-md text-sm w-full sm:w-auto text-[#14235C]">
    <img src="/public/file.svg" alt="pdf" className="w-6 h-6" />
    <span className="truncate">{fileName}</span>
    <img
      src="/public/Download.svg"
      alt="Download"
      className="w-5 h-5 ml-auto cursor-pointer"
      onClick={onDownload}
    />
  </div>
);