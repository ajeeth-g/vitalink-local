import { Button } from "@/components/ui";
import { Icon } from "@/components/widgets";

interface AppointmentButtonsProps {
    onToCome: () => void;
    onPassed: () => void;
}

export default function AppointmentButtons({ onToCome, onPassed }: AppointmentButtonsProps) {
    return (
        <div className="flex justify-left md:justify-between">
            <div className="flex gap-2 items-center justify-center">
                <Button variant="secondary" onClick={onToCome}>To Come</Button>
                <Button onClick={onPassed}>Passed</Button>
            </div>
            <Button className="md:flex hidden">
                <Icon src="/plus.svg" alt="Make an appointment" />
                <span>Make an appointment</span>
            </Button>
        </div>
    )
}