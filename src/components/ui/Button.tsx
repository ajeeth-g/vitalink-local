import { Loader2 } from "lucide-react";

export interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
  isLoading?: boolean;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  onClick,
  type,
  className,
  disabled,
  isLoading,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${
        variant === "primary" ? "bg-[#8fb0d7] text-white" : "text-[#8fb0d7]"
      } border border-2 border-[#8fb0d7] hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-xl transition-all duration-300 ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {isLoading ? <Loader2 className="animate-spin" /> : children}
    </button>
  );
}
