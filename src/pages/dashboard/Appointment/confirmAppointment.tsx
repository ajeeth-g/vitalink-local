import Popup from "reactjs-popup";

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
        label: 'First general',

    },
];

export default function ConfirmAppointment() {
    return (
        <>
            <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-10 p-4">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 items-center">
                    <div className="rounded-full">
                        <img
                            src="/profile.svg"
                            alt="Profile"
                            className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-full"
                        />
                    </div>

                    <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
                        <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold tracking-wide">
                            Dr. Ftoumata Binta Balade
                        </div>
                        <div className="text-gray-400 text-sm mb-2 tracking-wide">General Practitioner</div>
                    </div>
                </div>
            </div>
            <div className="text-[15px] sm:text-[15px] text-[#14235C] mb-2 mt-5 tracking-wide tracking-wide">
                Confirm the appointment
            </div>

            <div className="flex flex-col lg:flex-row gap-6 border-[3px] border-gray-200 bg-white rounded-xl p-5">
                <div className="flex-1 mb-4 lg:mb-0">
                    <div className="flex gap-4 items-center">
                        <img src="/user.svg" className="w-5 h-5" alt="icon" />
                        <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Ismael Diallo</div>
                    </div>

                    <div className="flex gap-4 items-center mt-2">
                        <img src="/doctor.svg" className="w-5 h-5" alt="icon" />
                        <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Dr. Fatoumata Binta Balde</div>
                    </div>
                    <div className="flex gap-4 items-center mt-2">
                        <img src="/calendar.svg" className="w-5 h-5" alt="icon" />
                        <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Tuesday, April 21, 10:15 a.m.</div>
                    </div>
                    <div className="flex gap-4 items-center mt-2">
                        <img src="/location.svg" className="w-5 h-5" alt="icon" />
                        <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Ignace Deen Hospital, Republic Avenue, Conakry, Guinea</div>
                    </div>
                </div>

                <div className="flex-1">
                    <div className="flex gap-4">
                        <img src="/loading.svg" className="w-5 h-5" alt="icon" />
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

                    <div className="flex gap-4  mt-5">
                        <img src="/location.svg" className="w-5 h-5" alt="icon" />
                        <div className="text-[15px] lg:text-[15px] text-[#14235C] tracking-wide">Reason for consultation: persistent headache for 3 days, accompanied by dizziness and nausea. Symptoms: moderate to intense headaches, not relieved by paracetamol. Dizziness in standing position. Nausea without vomiting. Pas of fever</div>
                    </div>
                </div>


            </div>

            <div className="flex mt-6 gap-4 ">

                <button className="flex w-full rounded-2xl text-[#14235C] py-2 px-4 ml-2 mb-2 justify-center items-center bg-[#bfd4e9]">
                    <div>
                        <img src="/cancel_appointment.svg" alt="Add" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center mx-2 text-[15px] sm:text-[15px] tracking-wide">
                        Cancel this appointment
                    </div>
                </button>

                <Popup
                    trigger={
                        <button className="flex w-full  rounded-2xl border-2 border-blue-200 text-[#14235C] py-3 px-4 justify-center items-center shadow-lg  mr-2 mb-2" >
                            <div>
                                <img src="/confirm_appointment.svg" alt="Add" className="w-5 h-5" />
                            </div>
                            <div className="text-[#14235C] text-[15px] sm:text-[15px] tracking-wide">Confirm this appointment</div>
                        </button>
                    }
                    modal
                    closeOnDocumentClick
                    overlayStyle={{ background: 'rgba(0, 0, 0, 0.4)' }}
                    contentStyle={{ borderRadius: '10px', width: '40%', height: '40%', padding: 0 }} // <-- Remove any default background or padding
                >
                    <div className="bg-[#bfd4e9] w-full h-full rounded-[10px] flex flex-col justify-center items-center p-4">
                        <img src="/booked_appointment.svg" alt="Add" className="mb-4" />
                        <div className="text-[#14235C] text-[15px] sm:text-[15px] tracking-wide text-center">
                            You're booked for an appointment! Don't forget to prepare if necessary.
                        </div>
                    </div>
                </Popup>
            </div>


            <div className="flex items-center justify-center">

            </div>
        </>

    )
}