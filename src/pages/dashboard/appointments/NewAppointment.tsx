import { Breadcrumbs, Button } from "@/components/ui";
import { Icon } from "@/components/widgets";
import { AppointmentButtons, NoAppointments, SearchAppointmentBar, SpecialitySearchResult } from "@/pages/dashboard/appointments";
import moment from "moment";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Popup from "reactjs-popup";
import { passedAppointments, specialistsArr } from "./constant";
import AppointmentCard from "./AppointmentCard";
import type { Appointment, Specialist } from "./types";

export default function NewAppointment() {
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [specialists, setSpecialists] = useState<Specialist[]>([]);

    const [option, setOption] = useState("toCome");

    const handleSearch = (search: string) => {
        const filteredSpecialists = specialistsArr.filter((specialist) => {
            return specialist.name.toLowerCase().includes(search.toLowerCase());
        });

        setSpecialists(filteredSpecialists);
    }

    return (
        <div className="flex flex-col h-full overflow-auto">
            {/* Breadcrumbs */}
            <div className="flex py-2 border-b border-[#dde3e9] mb-4">
                <Breadcrumbs items={[
                        <Link to="/dashboard" className="flex items-center gap-2">
                            <Icon src="/home.svg" alt="Home" className="w-5 h-5" />Home
                        </Link>,
                        <Link to="/dashboard/appointments" className="flex items-center gap-2">
                            <span>Appointment</span>
                        </Link>,
                        <span>Research</span>
                    ]} 
                />
            </div>

            {/* Search Specialists */}
            <div className="flex flex-col">
                <SearchAppointmentBar onSearch={handleSearch} />
            </div>

            {specialists.length > 0 && <div className="flex mt-2 bg-white p-3 h-full overflow-auto">
                <SpecialitySearchResult specialists={specialists} />
            </div>}
        </div>
    )
}