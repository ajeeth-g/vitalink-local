import { Input } from "@/components/ui";

interface SearchAppointmentBarProps {
    onSearch: (search: string) => void;
}

export default function SearchAppointmentBar({ onSearch }: SearchAppointmentBarProps) {

    return (
        <div className="flex flex-col">
            <Input type="text" placeholder="Search" onChange={(e) => onSearch(e.target.value)} />
        </div>
    )
}