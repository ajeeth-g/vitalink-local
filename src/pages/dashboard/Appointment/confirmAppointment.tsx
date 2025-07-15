import { Icon } from "@/components/widgets";
import Popup from "reactjs-popup";
import { specialistsArr } from "../appointments/constant";
import { useEffect, useState } from "react";
import type { Specialist } from "../appointments/types";
import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "@/components/ui";

interface GenderOption {
    label: string;

}

const genderOptions: GenderOption[] = [
    {
        label: 'General '

    },

    {
        label: 'Child',

    },
    {
        label: 'Consultation',

    },

];



export default function ConfirmAppointment() {
    const { id } = useParams();
    console.log(id)

    const [specialist, setSpecialist] = useState<Specialist | null>(null);
    useEffect(() => {
        const specialist = specialistsArr.find((specialist: any) => specialist.id === Number(id));
        if (specialist) {
            setSpecialist(specialist);
        }
    }, [id]);
    return (
        <>
        <div className="flex py-2 border-b border-[#dde3e9] mb-4">
                        <Breadcrumbs items={[
                            <Link to="/dashboard" className="flex items-center gap-2">
                                <Icon src="/home.svg" alt="Home" className="w-5 h-5" />Home
                            </Link>,
                            <Link to="/dashboard/appointments" className="flex items-center gap-2">
                                Appointment
                            </Link>,
                        ]}
                        />
                    </div>
            <div className="hidden md:flex flex-col mb-4">
                <div className="flex justify-between">
                    <div className="flex flex-wrap gap-[20px] ">
                        <div className="rounded-full">
                            <Icon src="/avatar.svg" alt="Profile" className="w-27 h-27" />
                        </div>

                        <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
                            <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold tracking-wide">
                                {specialist?.name}
                            </div>
                            <div className="text-gray-400 text-sm mb-2 tracking-wide">{specialist?.speciality}</div>

                        </div>
                    </div>


                </div>
            </div>

            <div className="text-[16px] sm:text-[16px] text-[#14235C] h-[44px] mt-[32px]  tracking-wide tracking-wide font-[400]">
                Confirm the appointment
            </div>

            <div className="flex flex-col lg:flex-row border-[3px] border-gray-200 bg-white rounded-xl p-5 gap-5">
                <div className="flex flex-col gap-[16px] w-full">
                    <div className="flex gap-[10px] items-center ">
                        <img src="/user.svg" alt="icon" />
                        <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Binta Balde</div>
                    </div>

                    <div className="flex gap-[10px] items-center">
                        <img src="/doctor.svg" alt="icon" />
                        <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Dr. Fatoumata Binta Balde</div>
                    </div>

                    <div className="flex gap-[10px] items-center">
                        <img src="/calendar.svg" alt="icon" />
                        <div className="text-[14px] lg:text-[14px] text-[#14235C] tracking-wide font-[400]">Tuesday, April 21, 10:15 a.m.</div>
                    </div>

                    <div className="flex gap-[10px] items-center">
                        <img src="/calendar.svg" alt="icon" />
                        <div className="text-[14px] lg:text-[14px] text-[#14235C] tracking-wide font-[400]">General medicine follow-up consultation</div>
                    </div>

                    <div className="flex gap-[10px] items-center">
                        <img src="/location.svg" alt="icon" />
                        <div className="text-[14px] lg:text-[14px] text-[#14235C] tracking-wide font-[400]">Ignace Deen Hospital, Republic Avenue, Conakry, Guinea</div>
                    </div>

                </div>
                <div className="flex flex-col gap-[16px]">
                    <div className="flex gap-[10px] items-center ">
                        <img src="/loading.svg" alt="icon" />
                        {genderOptions.map((option) => (
                            <div className="mt-2">
                                <button type="button" className=" h-[32px] bg-[#BFD4E9] font-medium rounded-[12px] text-[14px] sm:text-[14px] text-[#14235C] px-5 py-2.5 flex justify-center items-center font-[400]">
                                    {option.label}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-[10px]">
                        <img src="/message.svg" alt="icon" />
                        <div className="text-[14px] lg:text-[14px] text-[#14235C] tracking-wide font-[400]">Reason for consultation: persistent headache for 3 days, accompanied by dizziness and nausea. Symptoms: moderate to intense headaches, not relieved by paracetamol. Dizziness in standing position. Nausea without vomiting. Pas of fever</div>
                    </div>
                </div>
            </div>

            <div className="flex mt-6  gap-[36px]">
                <button className="flex lg:w-full w-[446px] h-[52px] rounded-[20px] justify-center items-center bg-[#90B0D8] text-[#EDF8F9]  font-[400] text-[20px] sm:text-[20px] gap-[8px]">
                    <img src="/cancel_appointment.svg" alt="Add" />
                    Cancel this appointment
                </button>

                <Popup
                    trigger={
                        <button className=" flex lg:w-full w-[446px] h-[52px] rounded-[20px] justify-center items-center border-[2px] text-[#90B0D8]  font-[400] text-[20px] sm:text-[20px] gap-[8px]">
                            <img src="/confirm_appointment.svg" alt="Add" />
                            Cancel this appointment
                        </button>
                    }
                    modal
                    closeOnDocumentClick
                    overlayStyle={{ background: 'rgba(0, 0, 0, 0.4)' }}
                    contentStyle={{ borderRadius: '10px', width: '40%', height: '40%', padding: 0 }}
                >
                    <div className="bg-[#bfd4e9] w-full h-full rounded-[10px] flex flex-col justify-center items-center p-4">
                        <img src="/booked_appointment.svg" alt="Add" className="mb-4" />
                        <div className="text-[#14235C] text-[15px] sm:text-[15px] tracking-wide text-center">
                            You're booked for an appointment! Don't forget to prepare if necessary.
                        </div>
                    </div>
                </Popup>
            </div>
        </>
    )
}