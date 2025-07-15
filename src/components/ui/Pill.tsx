interface PillProps {
    label: string;
}

export default function Pill({ label }: PillProps) {
    return (
        <div className="flex gap-2 border rounded-lg px-4 text-sm py-1 border-2 border-[#91b0d8]">
            {label}
        </div>
    )
}