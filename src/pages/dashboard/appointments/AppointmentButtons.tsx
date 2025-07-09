import { Button } from "@/components/ui";
import { Icon } from "@/components/widgets";

export default function AppointmentButtons() {
    return (
        <div className="flex justify-left md:justify-between">
            <div className="flex gap-2 items-center justify-center">
                <Button variant="secondary">To Come</Button>
                <Button>Passed</Button>
            </div>
            <Button className="md:flex hidden">
                <Icon src="/plus.svg" alt="Make an appointment" />
                <span>Make an appointment</span>
            </Button>
        </div>
    )
}