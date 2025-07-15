interface LargeChipProps {
  value: string;
  selected: boolean;
  onClick: (value: string) => void;
  className?: string;
  children?: React.ReactNode;
}

export default function LargeChip({ 
  value, 
  selected, 
  onClick, 
  className = "",
  children 
}: LargeChipProps) {
  return (
    <button
      type="button"
      className={`px-4 py-4 w-full text-black rounded-lg border text-sm border-[#BFD4E9] transition hover:cursor-pointer ${
        selected 
          ? "bg-[#BFD4E9]" : "bg-white hover:bg-[#BFD4E9]/30"
      } ${className}`}
      onClick={() => onClick(value)}
    >
      {children || value}
    </button>
  );
}