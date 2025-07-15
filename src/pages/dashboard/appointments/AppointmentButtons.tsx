import { Button } from "@/components/ui";
import { Icon } from "@/components/widgets";

interface AppointmentButtonsProps {
    onToCome: () => void;
    onPassed: () => void;
    onMakeAppointment: () => void;
}

export default function AppointmentButtons({ onToCome, onPassed, onMakeAppointment }: AppointmentButtonsProps) {
    return (
        <div className="flex justify-left md:justify-between">
            <div className="flex gap-2 items-center justify-center">
                <Button variant="secondary" onClick={onToCome}>To Come</Button>
                <Button onClick={onPassed}>Passed</Button>
            </div>
           <button
                    className="flex w-[258px] h-[48px] rounded-[10px] gap-[8px] bg-[#85B1F8] items-center justify-center self-center sm:self-auto"
                >
                    <div className="w-[24px] h-[24px]">
                        <img src="/plus.svg" alt="Date Icon" />
                    </div>
                    <div className="w-[166px] h-[20px] text-white text-[16px] font-[500]">
                        Make an appointment
                    </div>
                </button>
        </div>
    )
}