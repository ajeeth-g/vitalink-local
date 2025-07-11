import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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

interface GenderOption {
    label: string;

}

const genderOption: GenderOption[] = [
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

export default function Category() {
    const navigate = useNavigate();

    const [selectedGender, setSelectedGender] = useState('');

    const handleMakeAppointment = () => {
        navigate("/dashboard/appointment/dateappointment");
    };

    return (
        <div className="relative">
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

            <div className="text-[15px] sm:text-[15px] text-[#14235C] mb-2 tracking-wide">
                Have you ever been to Soviet?
            </div>
            <div className='flex'>
                <button className="flex w-full sm:w-24 rounded-3xl border border-gray-300 text-gray-400 py-3 px-4 bg-[#bfd4e9] justify-center items-center shadow-lg" >
                    <div className="text-[#14235C] text-[15px] sm:text-[15px] tracking-wide">Yes</div>
                </button>
                <button className="mx-2 flex w-full sm:w-24 rounded-3xl border border-gray-300 text-gray-400 py-3 px-4 bg-[#bfd4e9] justify-center items-center shadow-lg" >
                    <div className="text-[#14235C] text-[15px] sm:text-[15px] tracking-wide">No</div>
                </button>
            </div>




            <div className="flex flex-col lg:flex-row  rounded-xl p-5 mt-5 lg:grid grid-cols-2 gap-4" >
                <div>
                    <div className='text-[#14235C] text-[16px] sm:text-[16px] w-[453px] h-[44px] tracking-wide font-[400]'>
                        Select the category
                    </div>
                    {genderOptions.map((option) => (
                        <>
                            <button className=" flex w-full sm:full rounded-xl border border-gray-300 text-gray-400 py-3 px-4 bg-white justify-center items-center shadow-lg mb-2 text-[15px] sm:text-[15px] w-[454px] h-[55px]" >
                                <div className="text-[#14235C] tracking-wide">{option.label}</div>
                            </button>
                        </>
                    ))}
                </div>


                <div>
                    <div className='text-[#14235C] text-[16px] sm:text-[16px] w-[453px] h-[44px] tracking-wide font-[500]'>
                        How are you feeling today?
                    </div>
                    <div className="flex flex-wrap  bg-white gap-[10px] p-[14px]">
                        {genderOptions.map((option) => (
                            <div className="mt-2">
                                <button type="button" className=" h-[32px] bg-white  border-2 border-[#90B0D8] font-medium rounded-[12px] text-[15px] sm:text-[15px] text-[#14235C] px-5 py-2.5 flex justify-center items-center">
                                    {option.label}
                                </button>

                            </div>
                        ))}
                    </div>
                </div>

                {/* <div className="">
                    <div className="flex flex-col gap-4">
                        <div className=" gap-4 items-center">
                            <div className="flex gap-4 items-center">
                                <div className="text-[18px] lg:text-[15px] text-[#14235C] tracking-wide">How are you feeling today?</div>
                            </div>
                            <div className="flex flex-wrap gap-4 rounded-xl bg-white p-2 mt-2">
                                {genderOption.map((option) => (
                                    <div className=''>
                                        <button
                                            className=" sm:w-32  rounded-2xl border-2 border-[#d2d7e8] py-2 px-4 text-[15px] sm:text-[15px] text-center text-[#14235C] tracking-wide"
                                        >
                                            {option.label}
                                        </button>
                                    </div>
                                ))}
                            </div>

                        </div>

                        <div className=" items-center">
                            <div className="flex gap-4 items-center">
                                <div className="text-[18px] lg:text-[15px] text-[#14235C] tracking-wide">Comment</div>
                            </div>
                            <div className="flex flex-wrap gap-4 rounded-xl bg-white p-2 mt-2">

                                <div className='rounded-2xl py-2 px-4 text-[15px] sm:text-[15px] text-gray-200 tracking-wide'>
                                    Reason for consultation: persistent headache for 3 days, accompanied by dizziness and nausea. Symptoms: moderate to intense headaches, not relieved by paracetamol. Dizziness in standing position. Nausea without vomiting. Pas of fever
                                </div>

                            </div>

                        </div>


                    </div>
                </div> */}
            </div>
            <div className="flex justify-end bottom-0 ">
                <button className=" flex w-full sm:w-50 rounded-2xl border border-gray-300 text-gray-400 py-3 px-4 bg-[#bfd4e9] justify-center shadow-lg " onClick={handleMakeAppointment}>
                    <div className="text-[#14235C] text-[15px] sm:text-[15px] tracking-wide">Continue</div>
                </button>
            </div>
        </div>

    );
}
