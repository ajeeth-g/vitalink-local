import { useNavigate } from "react-router-dom";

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

export default function SpecialityProfile() {
    const navigate = useNavigate();

    const handleMakeAppointment = () => {
        navigate("/dashboard/appointment/makingappointment");
    };

    return (
        <div className="overflowY-hidden">
            <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-10 p-4">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 items-center">
                    <div className="rounded-full">
                        <img src="/profile.svg" alt="Profile" className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-full" />
                    </div>

                    <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
                        <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold tracking-wide">
                            Dr. Ftoumata Binta Balade
                        </div>
                        <div className="text-gray-400 text-sm mb-2 tracking-wide">General Practitioner</div>
                        <button className="w-full sm:w-64 mt-3 rounded-lg text-white bg-blue-300 py-2 px-4" onClick={handleMakeAppointment}>
                            + Make an appointment
                        </button>
                    </div>
                </div>

                <div className="flex justify-center lg:justify-end gap-6 mt-4 lg:mt-0">
                    <img src="/share.png" className="w-8 h-8 sm:w-10 sm:h-10" alt="Share" />
                    <img src="/like.png" className="w-8 h-8 sm:w-10 sm:h-10" alt="Like" />
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 border-[3px] border-gray-200 bg-white rounded-xl p-5">
                <div className="flex-1 mb-4 lg:mb-0">
                    <div className="flex gap-4 items-center">
                        <img src="/address.png" className="w-5 h-5" alt="icon" />
                        <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Addresses</div>
                    </div>
                    <div className="text-[15px] lg:text-[15px] text-[#14235C] mt-3 tracking-wide">
                        Ignace Deen Hospital, Republic Avenue, Conakry, Guinea
                    </div>
                </div>

                <div className="flex-1">
                    <div className="flex flex-col gap-4">
                        <div className="flex gap-4 items-center">
                            <img src="/phone.png" className="w-5 h-5" alt="icon" />
                            <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Phone:</div>
                            <div className="text-[15px] text-[#14235C] tracking-wide">+224652587445</div>
                        </div>

                        <div className="flex gap-4 items-center">
                            <img src="/time.png" className="w-5 h-5" alt="icon" />
                            <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Working Hours:</div>
                            <div className="text-[15px] text-[#14235C] tracking-wide">From 8 a.m. to 6 p.m.</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row  border-[3px] border-gray-200 bg-white rounded-xl p-5 mt-5 lg:grid grid-cols-2 gap-4" >
                <div className="flex-1 mb-4 lg:mb-0 ">
                    <div className="flex gap-4 items-center">
                        <img src="/address.png" className="w-5 h-5" alt="icon" />
                        <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Prensentation</div>
                    </div>
                    <div className="text-[15px] lg:text-[15px] text-[#14235C] mt-3 tracking-wide">
                        I have extensive experience in my field, providing high-quality services to my patients. I graduated from renowned educational institutions and completed continuing education courses, which allows me to apply modern treatment methods. My approach to patients is to listen carefully, taking into account their individual characteristics, and offer the most effective solution. I strive to build trusting relationships
                    </div>
                    <div className="flex flex-wrap gap-4">
                        {genderOptions.map((option) => (
                            <div>
                                <button
                                    className=" sm:w-32 rounded-2xl border-2 border-[#d2d7e8] py-2 px-4 text-text-[15px] sm:text-[15px] text-center text-[#14235C] tracking-wide"
                                >
                                    {option.label}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="">
                    <div className="flex flex-col gap-4">
                        <div className=" gap-4 items-center">
                            <div className="flex gap-4 items-center">
                                <img src="/address.png" className="w-5 h-5" alt="icon" />
                                <div className="text-[18px] lg:text-[15px] text-[#14235C] tracking-wide">Language of Communication</div>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                {genderOptions.map((option) => (
                                    <div>
                                        <button
                                            className=" sm:w-32 rounded-2xl border-2 border-[#d2d7e8] py-2 px-4 text-[15px] sm:text-[15px] text-center text-[#14235C] tracking-wide"
                                        >
                                            {option.label}
                                        </button>
                                    </div>
                                ))}
                            </div>

                        </div>

                        <div className=" gap-4 items-center">
                            <div className="flex gap-4 items-center">
                                <img src="/address.png" className="w-5 h-5" alt="icon" />
                                <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Payments methods</div>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                {genderOptions.map((option) => (
                                    <div>
                                        <button
                                            className=" sm:w-32 rounded-2xl border-2 border-[#d2d7e8] py-2 px-4 text-[15px] sm:text-[15px] text-center text-[#14235C] tracking-wide"
                                        >
                                            {option.label}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}