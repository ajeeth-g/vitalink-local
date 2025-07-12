interface TooltipProps {
    text: string;
    children: React.ReactNode;
  }
  
export default function Tooltip({ text, children }: TooltipProps) {
    return (
        <div className="relative group w-max">
            {children}
            <div className="absolute top-full left-1/2 -translate-x-1/2 opacity-0 mt-1
                           group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                {/* Arrow pointing up */}
                <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent 
                               border-b-white mx-auto"></div>
                {/* Tooltip box */}
                <div className="bg-white text-left text-black px-3 py-2 rounded-md text-xs w-35 shadow-lg">
                    {text}
                </div>
            </div>
        </div>
    );
}
  