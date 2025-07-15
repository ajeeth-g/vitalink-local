import { Input } from "@/components/ui";

interface SearchAppointmentBarProps {
    onSearch: (search: string) => void;
}

export default function SearchAppointmentBar({ onSearch }: SearchAppointmentBarProps) {

    return (
        <div className="flex flex-col">
            <form className=" ">
                <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
                <div className="relative">
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                    </div>
                    <input type="search" id="default-search" className="w-full p-4 ps-10 text-sm text-gray-900 rounded-2xl bg-[#bfd4e9] inset-shadow-sm inset-shadow-indigo-500/50" placeholder="Name, Speciality, First name" onChange={(e) => onSearch(e.target.value)} />
                    <div className="absolute inset-y-0 end-0 flex items-center pe-3 cursor-pointer" >
                        <img src="/image.png" className="w-8 h-8" alt="icon" />
                    </div>
                </div>
            </form>
        </div>
    )
}
