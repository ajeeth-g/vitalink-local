import { Icon } from "@/components/widgets";
import type { Appointment } from "./types";
import { Button } from "@/components/ui";

interface AppointmentCardProps {
    appointment: Appointment;
}

export default function AppointmentCard({ appointment }: AppointmentCardProps) {
    return (
        <div className="flex flex-col w-full rounded-lg shadow-md bg-white">

            {/* Card Header */}
            <div className="flex p-2 w-full rounded-t-lg items-center px-2 justify-between bg-[#b0c8e3]">

                {/* Date */}
                <div className="flex gap-2 items-center">
                    <Icon src="/calendar2.svg" alt="calendar" />
                    <span className="text-sm">{appointment.date}</span>
                </div>

                {/* Time */}
                <div className="flex items-center gap-1">
                    <Icon src="/time.svg" alt="time" />
                    <span className="text-sm">{appointment.time}</span>
                </div>

                {/* Three dots */}
                <div className="flex items-center">
                    <Icon src="/three-dots.svg" alt="three dots" />
                </div>
            </div>

            {/* Card Body */}
            <div className="flex flex-col w-full  h-full p-4 gap-4">
                <div className="flex  w-full gap-2">
                    <div>
                        <Icon src="/avatar.svg" alt="doctor" />
                    </div>
                    <div>
                        <p className="font-semibold">{appointment.doctor}</p>
                        <p className="text-sm">{appointment.speciality}</p>
                    </div>
                </div>

                <div className="">
                    <p>Type of consultation: {appointment.notes}</p>
                </div>
                <div className="flex justify-end mt-2">
                    <Button variant="secondary">Book Again</Button>
                </div>
            </div>
        </div>
    )
}