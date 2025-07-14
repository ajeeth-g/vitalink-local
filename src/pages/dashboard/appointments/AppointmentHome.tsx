import { Breadcrumbs, Button } from "@/components/ui";
import { Icon } from "@/components/widgets";
import { AppointmentButtons, NoAppointments } from "@/pages/dashboard/appointments";
import moment from "moment";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Popup from "reactjs-popup";
import { passedAppointments } from "./constant";
import AppointmentCard from "./AppointmentCard";
import type { Appointment } from "./types";

export default function AppointmentHome() {
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState<Appointment[]>([]);

    const [option, setOption] = useState("toCome");

    const handleMakeAppointment = () => {
        navigate("/dashboard/appointments/new");
    };

    const handlePassed = () => {
        setAppointments(passedAppointments);
    }

    const handleToCome = () => {
        setAppointments([]);
    }

    return (
        <div className="flex flex-col h-full overflow-auto">
            {/* Breadcrumbs */}
            <div className="flex py-2 border-b border-[#dde3e9] mb-4">
                <Breadcrumbs items={[
                        <Link to="/dashboard" className="flex items-center gap-2">
                            <Icon src="/home.svg" alt="Home" className="w-5 h-5" />Home
                        </Link>,
                        <span>Appointment</span>
                    ]} 
                />
            </div>

            {/* Appointment buttons */}
            <div className="mb-4">
                <AppointmentButtons onMakeAppointment={handleMakeAppointment} onToCome={handleToCome} onPassed={handlePassed} />
            </div>

            {/* No Appointments */}
            {!appointments.length && <div className="flex justify-center w-full h-full">
                <NoAppointments onMakeAppointment={handleMakeAppointment} />
            </div>}

            {appointments.length > 0 && 
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {appointments.map((appointment) => (
                        <AppointmentCard key={appointment.id} appointment={appointment} />
                    ))}
                </div>
            }
        </div>
    )
}