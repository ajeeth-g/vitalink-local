
export default function Sidebar({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-[#edf8f9] w-64">
            <div className="flex items-center justify-center h-full">
                {children}
            </div>
        </div>
    );
}