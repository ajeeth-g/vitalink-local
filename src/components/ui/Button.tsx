import { Loader2 } from "lucide-react";

export interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    disabled?: boolean;
    isLoading?: boolean;
    variant?: 'primary' | 'secondary';
    type?: 'button' | 'submit' | 'reset';
}

export default function Button({ children, onClick, className, disabled, isLoading, variant = 'primary', type = 'button' }: ButtonProps) {
    return (
        <button
            className={`${variant === 'primary' ? 'bg-[#8fb0d7] text-white hover:bg-[#7a9bc4] hover:border-[#7a9bc4] border-2 border-[#8fb0d7]' : 'text-[#8fb0d7] hover:text-[#7a9bc4] hover:border-[#7a9bc4] border-2 border-[#8fb0d7]'} hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-xl transition-all duration-300 ${className}`}
            onClick={onClick}
            disabled={disabled}
            type={type}
        >
            {isLoading ? <Loader2 className="animate-spin" /> : children}
        </button>
    );
}
