import { Button } from "@/components/ui";
import { Icon } from "@/components/widgets";

export default function NoAppointments() {
    return (
        <div className="flex flex-col items-center md:w-1/2 text-center">
            <Icon className="w-80 h-80 md:w-100 md:h-100 cursor-default" src="/no-appointments.svg" alt="No Appointments" />
            <p className="text-gray-400">You currently have no appointments scheduled. Would you like to make an appointment with a healthcare professional?</p>
            <Button className="flex md:hidden mt-2">
                <Icon src="/plus.svg" alt="Make an appointment" />
                <span>Make an appointment</span>
            </Button>
        </div>
    )
}