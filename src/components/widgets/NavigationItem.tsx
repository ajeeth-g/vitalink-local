interface NavigationItemProps {
    icon: React.ReactNode;
    label: string;
}

export default function NavigationItem({ icon, label }: NavigationItemProps) {
    return (
        <div className="flex gap-2 items-center p-3 hover:bg-[#bfd4e9] hover:shadow-md rounded-md">
            {icon}
            <span>{label}</span>
        </div>
    );
}