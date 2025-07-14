import { Icon } from "@/components/widgets"
import type { Specialist } from "./types"

interface SpecialitySearchResultProps {
    specialists: Specialist[]
}

export default function SpecialitySearchResult({ specialists }: SpecialitySearchResultProps) {
    return (
        <div className="flex flex-col w-full">
            {specialists.map((specialist, index) => {
                return (
                    <div className={`flex w-full gap-2 items-center p-2 rounded-sm cursor-pointer mt-1 ${index % 2 ? 'bg-white' : 'bg-[#f6f6f6]'}`}>
                        <div>
                            <Icon src="/avatar.svg" alt="doctor" />
                        </div>
                        <div>
                            <p className="font-semibold">{specialist.name}</p>
                            <p className="text-sm">{specialist.speciality}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}