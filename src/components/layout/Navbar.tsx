import Icon from "../widgets/Icon";

interface NavbarProps {
    label: string;
}

export default function Navbar({ label }: NavbarProps) {
    return (
        <div className="bg-[#edf8f9] h-16 flex justify-between items-center p-6">
            <span className="text-lg font-bold">{label}</span>
            <div className="flex gap-3">
                <div className="rounded-full bg-white p-2">
                    <Icon src="/Bell.svg" alt="Bell" />
                </div>
                <div className="rounded-full flex items-center justify-center">
                    <Icon width={32} height={32} src="/avatar.svg" alt="Avatar" />
                </div>
                <div className="rounded-full p-2">
                    <Icon src="/logout.svg" alt="Logout" />
                </div>
            </div>
        </div>
    );
}