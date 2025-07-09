import { useState } from 'react';

interface GenderOption {
    label: string;

}

const genderOptions: GenderOption[] = [
    {
        label: 'General medicine follow-up consultation'

    },
    {
        label: 'Infant — General Medicine Follow-up Consultation',

    },
    {
        label: 'Infant — First general medicine follow-up consultation',

    },
    {
        label: 'Child — General Medicine Follow-up Consultation',

    },
];

export default function Category() {
    const [selectedGender, setSelectedGender] = useState('');

    return (
        <div className="overflowY-hidden">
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
                        <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold">
                            Dr. Ftoumata Binta Balade
                        </div>
                        <div className="text-gray-400 text-sm mb-2">General Practitioner</div>
                    </div>
                </div>
            </div>

            <div className="text-[18px] sm:text-[20px] text-[#14235C] mb-2">
                Have you ever been to Soviet?
            </div>
            <div className='flex'>
                <button className="flex w-full sm:w-24 rounded-3xl border border-gray-300 text-gray-400 py-3 px-4 bg-[#bfd4e9] justify-center items-center shadow-lg" >
                    <div className="text-[#14235C]">Yes</div>
                </button>
                <button className="mx-2 flex w-full sm:w-24 rounded-3xl border border-gray-300 text-gray-400 py-3 px-4 bg-[#bfd4e9] justify-center items-center shadow-lg" >
                    <div className="text-[#14235C]">No</div>
                </button>
            </div>
            <div className='flex flex-col lg:flex-row gap-6 rounded-xl p-5 mt-5'>
            <div>
                <div className='text-[#14235C] mt-5 mb-5'>
                    Select the category
                </div>
                {genderOptions.map((option) => (
                    <>
                        <button className=" flex w-full sm:full rounded-xl border border-gray-300 text-gray-400 py-3 px-4 bg-white justify-center items-center shadow-lg mb-2" >
                            <div className="text-[#14235C]">{option.label}</div>
                        </button>
                    </>
                ))}
            </div>
            <div>
                <div className='text-[#14235C] mt-5 mb-5'>
                    Select the category
                </div>
                {genderOptions.map((option) => (
                    <>
                        <button className=" flex w-full sm:full rounded-xl border border-gray-300 text-gray-400 py-3 px-4 bg-white justify-center items-center shadow-lg mb-2" >
                            <div className="text-[#14235C]">{option.label}</div>
                        </button>
                    </>
                ))}
            </div>
            </div>
        </div>
    );
}
