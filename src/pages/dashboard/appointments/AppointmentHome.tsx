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

    const handlePassed = (type: any) => {
        setOption(type)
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
                <div className="flex flex-col lg:w-full w-[928px] h-[50px] justify-between sm:flex-row sm:items-center mt-[16px] gap-[12px] sm:gap-0">
                    <div className="flex gap-[10px]  sm:w-[222px] h-[52px] justify-center sm:justify-start">
                        <button
                            className={`w-[106px] h-[48px] ${option === 'toCome' ? 'bg-[#A9C7DD] text-white' : ''
                                } pr-[24px] pl-[24px] pt-[10px] pb-[10px] text-[14px] rounded-[10px] gap-[8px] border-[2px] border-[#A9C7DD]`}
                            onClick={() => handlePassed('toCome')}
                        >
                            <div className={`w-[58px] h-[20px] ${option == 'toCome' ? 'text-white' : 'text-[#93AFA8]'}`}>To come</div>
                        </button>

                        <button
                            className={`w-[106px] h-[48px] ${option != 'toCome' ? 'bg-[#A9C7DD] text-white' : ''
                                } pr-[24px] pl-[24px] pt-[10px] pb-[10px] text-[14px] rounded-[10px] gap-[8px] border-[2px] border-[#A9C7DD]`}
                            onClick={() => handlePassed('passes')}
                        >
                            <div className={`w-[58px] h-[20px] ${option != 'toCome' ? 'text-white' : 'text-[#93AFA8]'}`}>Passes</div>
                        </button>
                    </div>

                    <button
                        className="flex w-[258px] h-[48px] rounded-[10px] gap-[8px] bg-[#85B1F8] items-center justify-center self-center sm:self-auto"
                        onClick={handleMakeAppointment}
                    >
                        <div className="w-[24px] h-[24px]">
                            <img src="/plus.svg" alt="Date Icon" />
                        </div>
                        <div className="w-[166px] h-[20px] text-white text-[16px] font-[500]">
                            Make an appointment
                        </div>
                    </button>
                </div>            </div>

            {/* No Appointments */}
            {!appointments.length && <div className="flex justify-center w-full h-full">
                <NoAppointments onMakeAppointment={handleMakeAppointment} />
            </div>}

            {appointments.length > 0 &&
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {appointments.map((appointment) => (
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
                                {option == 'passes' ?
                                    <div className="flex justify-end mt-2">
                                        <div className="pt-[10px] pb-[10px] md:pr-[48px] lg:pr-[10px] flex justify-end">
                                            <button className="font-[500] w-[119px] h-[48px] tracking-wide border-[2px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD]">
                                                Book again
                                            </button>
                                        </div>                                </div>
                                    : <>
                                        <div className="flex  mt-2">
                                            <div className="flex pt-[10px] pb-[10px] pr-[48px] gap-[8px]">
                                                <div>
                                                    <button className="font-[500] w-[152px] h-[48px] tracking-wide border-[2px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD] ">
                                                        Change the date
                                                    </button>
                                                </div>
                                                <div>
                                                    <button className="font-[500] w-[92px] h-[48px] tracking-wide border-[1px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD]">
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>

                                        </div>
                                    </>}
                            </div>
                        </div>
                    ))}
                </div>
            }
        </div>
    )
}



