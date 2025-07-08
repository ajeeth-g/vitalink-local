interface NavigationItemProps {
    icon: React.ReactNode;
    label: string;
    isSelected: boolean;
}

export default function NavigationItem({ icon, label, isSelected }: NavigationItemProps) {
    return (
        <div className={`flex gap-2 cursor-pointer items-center px-4 py-2 hover:bg-[#bfd4e9] hover:shadow-md rounded-md ${isSelected ? 'bg-[#bfd4e9]' : ''}`}>
            {icon}
            <span>{label}</span>
        </div>
    );
}