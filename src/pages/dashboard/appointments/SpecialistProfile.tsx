import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { specialistsArr } from "./constant";
import type { Specialist } from "./types";
import { Icon } from "@/components/widgets";
import { Breadcrumbs, Button, Pill } from "@/components/ui";

interface GenderOption {
    label: string;

}

const genderOptions: GenderOption[] = [
    {
        label: 'General '

    },
    {
        label: 'Infant',

    },
    {
        label: 'Infant',

    },
    {
        label: 'Child',

    },
    {
        label: 'Consultation',

    },
    {
        label: 'Medicine Follow-up',

    },
    {
        label: 'First general',

    },
];

export default function SpecialistProfile() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [specialist, setSpecialist] = useState<Specialist | null>(null);

    const handleMakeAppointment = () => {
        navigate(`/dashboard/making-appointments/${id}`);
    };

    useEffect(() => {
        const specialist = specialistsArr.find((specialist) => specialist.id === Number(id));
        if (specialist) {
            setSpecialist(specialist);
        }
    }, [id]);

    return (
        <div className="flex flex-col overflow-auto h-full">
            {/* Breadcrumbs */}
            <div className="flex py-2 border-b border-[#dde3e9] mb-4">
                <Breadcrumbs items={[
                    <Link to="/dashboard" className="flex items-center gap-2">
                        <Icon src="/home.svg" alt="Home" className="w-5 h-5" />Home
                    </Link>,
                    <Link to="/dashboard/appointments" className="flex items-center gap-2">
                        Appointment
                    </Link>,
                    <span>Specialist</span>
                ]}
                />
            </div>

            {/* Header Desktop */}
            <div className="overflowX-hidden">
                <div className="hidden md:flex flex-col justify-between mb-4">
                    <div className="flex justify-between">
                        <div className="flex flex-wrap gap-4 ">
                            <div className="rounded-full">
                                <Icon src="/avatar.svg" alt="Profile" className="w-27 h-27" />
                            </div>

                            <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
                                <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold tracking-wide">
                                    {specialist?.name}
                                </div>
                                <div className="text-gray-400 text-sm mb-2 tracking-wide">{specialist?.speciality}</div>
                                <Button onClick={handleMakeAppointment}>
                                    <Icon src="/plus.svg" alt="Make an appointment" />
                                    <span>Make an appointment</span>
                                </Button>
                            </div>
                        </div>

                        <div className="flex">
                            <img src="/like.png" className="w-8 h-8 sm:w-10 sm:h-10" alt="Like" />
                            <img src="/share.png" className="w-8 h-8 sm:w-10 sm:h-10" alt="Share" />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 border-[3px] border-gray-200 bg-white rounded-xl p-5">
                    <div className="flex-1 mb-4 lg:mb-0 w-[436px] h-[74px]">
                        <div className="flex gap-4 items-center">
                            <img src="/address.png" className="w-5 h-5" alt="icon" />
                            <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Addresses</div>
                        </div>
                        <div className="text-[14px] lg:text-[14px] text-[#14235C] mt-3 tracking-wide font-[500]">
                            Ignace Deen Hospital, Republic Avenue, Conakry, Guinea
                        </div>
                    </div>

                    <div className="flex-1">
                        <div className="flex flex-col gap-4">
                            <div className="flex gap-4 items-center">
                                <img src="/phone.png" className="w-5 h-5" alt="icon" />
                                <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Phone:</div>
                                <div className="text-[14px] text-[#14235C] tracking-wide font-[400]">+224652587445</div>
                            </div>

                            <div className="flex gap-4 items-center">
                                <img src="/time.png" className="w-5 h-5" alt="icon" />
                                <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Working Hours:</div>
                                <div className="text-[14px] text-[#14235C] tracking-wide font-[400]">From 8 a.m. to 6 p.m.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row  border-[3px] border-gray-200 bg-white rounded-xl p-5 mt-5 lg:grid grid-cols-2 gap-[132px]" >
                    <div className="flex flex-col">
                        <div className="flex gap-4 items-center w-[375px] h-[30px] gap-[10px]">
                            <div className="w-[20px] h-[20px]">
                                <img src="/doctor.svg" className="" alt="icon" />
                            </div>
                            <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Prensentation</div>
                        </div>
                        <div className="text-[14px] lg:text-[14px] text-[#14235C]  tracking-wide gap-[10px] mt-2 font-[400]">
                            I have extensive experience in my field, providing high-quality services to my patients. I graduated from renowned educational institutions and completed continuing education courses, which allows me to apply modern treatment methods. My approach to patients is to listen carefully, taking into account their individual characteristics, and offer the most effective solution. I strive to build trusting relationships
                        </div>

                        <div className="flex flex-wrap  gap-[8px]">
                            {genderOptions.map((option) => (
                                <div className="mt-5">
                                    <button type="button" className=" h-[32px] bg-white  border-2 border-[#90B0D8]  rounded-[12px] text-[15px] sm:text-[15px] text-[#14235C] px-5 py-2.5 flex justify-center items-center font-[400]">
                                        {option.label}
                                    </button>

                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex gap-4 items-center w-[375px] h-[30px] gap-[10px]">
                            <div className="w-[20px] h-[20px]">
                                <img src="/globe.svg" className="" alt="icon" />
                            </div>
                            <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Language of communication</div>
                        </div>

                        <div className="flex flex-wrap  gap-[8px]">
                            {genderOptions.map((option) => (
                                <div className="mt-2">
                                    <button type="button" className=" h-[32px] bg-white  border-2 border-[#90B0D8] font-[400] rounded-[12px] text-[15px] sm:text-[15px] text-[#14235C] px-5 py-2.5 flex justify-center items-center">
                                        {option.label}
                                    </button>

                                </div>
                            ))}
                        </div>

                        <div className="flex gap-4 items-center w-[375px] h-[30px] gap-[10px] mt-5">
                            <div className="w-[20px] h-[20px]">
                                <img src="/payment.svg" className="" alt="icon" />
                            </div>
                            <div className="text-[16px] lg:text-[16px] text-[#14235C] tracking-wide font-[500]">Payments Method</div>
                        </div>

                        <div className="flex flex-wrap  gap-[8px]">
                            {genderOptions.map((option) => (
                                <div className="mt-2">
                                    <button type="button" className=" h-[32px] bg-white  border-2 border-[#90B0D8] font-[400] rounded-[12px] text-[15px] sm:text-[15px] text-[#14235C] px-5 py-2.5 flex justify-center items-center">
                                        {option.label}
                                    </button>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}






