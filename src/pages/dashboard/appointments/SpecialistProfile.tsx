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
        navigate("/dashboard/appointment/makingappointment");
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
            <div className="hidden md:flex flex-col justify-between mb-4">
                <div className="flex justify-between w-full">
                    <div className="flex flex-wrap gap-4 w-full">
                        <div className="rounded-full">
                            <Icon src="/avatar.svg" alt="Profile" className="w-27 h-27" />
                        </div>

                        <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
                            <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold tracking-wide">
                                {specialist?.name}
                            </div>
                            <div className="text-gray-400 text-sm mb-2 tracking-wide">{specialist?.speciality}</div>
                            <Button>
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

            {/* Header mobile */}
            <div className="md:hidden flex flex-col items-center">
                <div>
                    <Icon src="/avatar.svg" alt="Profile" className="w-27 h-27" />
                </div>

                <div className="flex flex-col justify-center items-center mt-2">
                    <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold tracking-wide">
                        {specialist?.name}
                    </div>
                    <div className="text-gray-400 text-sm mb-2 tracking-wide">{specialist?.speciality}</div>
                    <Button>
                        <Icon src="/plus.svg" alt="Make an appointment" />
                        <span>Make an appointment</span>
                    </Button>
                </div>
                <div className="flex mt-2">
                    <img src="/like.png" className="w-8 h-8 sm:w-10 sm:h-10" alt="Like" />
                    <img src="/share.png" className="w-8 h-8 sm:w-10 sm:h-10" alt="Share" />
                </div>
            </div>

            {/* Box 1 */}
            <div className="flex flex-col bg-white rounded-lg mt-2 border-3 border-[#94afa8] p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    <div className="flex flex-col h-full p-2">
                        {/* Address */}
                        <div>
                            <div className="flex gap-2 items-center">
                                <Icon src="/location2.svg" alt="language" />
                                <span>Address</span>
                            </div>
                            <div className="mt-4 md:pr-8">
                                <p className="text-sm">{specialist?.address}</p>
                            </div>
                        </div>
                    </div>


                    {/* Right side */}
                    <div className="flex flex-col h-full p-2 gap-2">
                        {/* Phone */}
                        <div className="flex justify-start gap-4">
                            <div className="flex gap-2 items-center">
                                <Icon src="/phone2.svg" alt="language" />
                                <span>Phone</span>
                            </div>
                            <span>{specialist?.phone}</span>
                        </div>
                        {/* Phone */}
                        <div className="flex justify-start gap-4 flex-wrap mt-2">
                            <div className="flex gap-2 items-center">
                                <Icon src="/clock2.svg" alt="language" />
                                <span>Working Hours</span>
                            </div>
                            <span>From {specialist?.workingHours}</span>
                        </div>
                    </div>

                    
                </div>
            </div>

            {/* Box 2 */}
            <div className="flex flex-col bg-white rounded-lg h-full mt-2 border-3 border-[#94afa8] p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    <div className="flex flex-col h-full p-2">
                        {/* Presentation */}
                        <div>
                            <div className="flex gap-2 items-center">
                                <Icon src="/medical2.svg" alt="language" />
                                <span>Presentation</span>
                            </div>
                            <div className="mt-4 md:pr-8">
                                <p className="text-sm">{specialist?.summary}</p>
                            </div>
                        </div>

                        {/* Areas of Expertise */}
                        <div className="flex gap-1 mt-4 flex-wrap">
                            {
                                specialist?.areasOfExpertise.map((area) => (
                                    <Pill label={area} />
                                ))
                            }
                        </div>
                    </div>


                    {/* Right side */}
                    <div className="flex flex-col h-full p-2">
                        {/* Languages */}
                        <div>
                            <div className="flex gap-1 items-center">
                                <Icon src="/globe.svg" alt="language" />
                                <span>Language of Communication</span>
                            </div>
                            <div className="mt-4 flex gap-2 flex-wrap">
                                {specialist?.languages.map((language) => (
                                    <Pill label={language} />
                                ))}
                            </div>
                        </div>

                        {/* Payment Methods */}
                        <div className="mt-4">
                            <div className="flex gap-1 items-center">
                                <Icon src="/wallet.svg" alt="language" />
                                <span>Payment Methods</span>
                            </div>
                            <div className="mt-2 flex gap-2 flex-wrap">
                                {specialist?.paymentMethods.map((paymentMethod) => (
                                    <Pill label={paymentMethod} />
                                ))}
                            </div>
                        </div>
                    </div>

                    
                </div>
            </div>
        </div>
    )
}