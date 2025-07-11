interface SidebarProps {
    children: React.ReactNode;
    isCollapsed: boolean;
}

export default function Sidebar({ children, isCollapsed }: SidebarProps) {
    return (
        <div className={`lg:block bg-[#edf8f9] transition-all duration-300 h-full ${isCollapsed ? 'w-16' : 'w-64'}`}>
            <div className="flex items-center justify-center">
                {children}
            </div>
        </div>
    );
}