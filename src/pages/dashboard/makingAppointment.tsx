import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface GenderOption {
    label: string;
    value: string;
    icon: string;
}

const genderOptions: GenderOption[] = [
    {
        label: 'Female',
        value: 'female',
        icon: '/profile.svg',
    },
    {
        label: 'Male',
        value: 'male',
        icon: '/profile.svg',
    },
    {
        label: 'Male',
        value: 'male',
        icon: '/profile.svg',
    },
    {
        label: 'Male',
        value: 'male',
        icon: '/profile.svg',
    },
];

export default function MakingAppointment() {
    const navigate = useNavigate();
    const [selectedGender, setSelectedGender] = useState('');
    const handleMakeAppointment = () => {
        navigate("/dashboard/appointment/category");
    };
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
                Who are you making this appointment for?
            </div>

            <div className="w-full grid grid-flow-col grid-rows-2 gap-2 sm:grid grid-flow-col grid-rows-2 gap-2">
                {genderOptions.map((option) => (
                    <label
                        key={option.value}
                        className={`w-full mt-3 rounded-lg py-2 px-4 flex justify-between items-center cursor-pointer border-2 border-gray-200 
              ${selectedGender === option.value
                                ? 'bg-[#bfd4e9] text-white'
                                : 'bg-white text-blue-900'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <img
                                src={option.icon}
                                alt={option.label}
                                className="w-10 h-10 object-cover rounded-full"
                            />
                            <span>{option.label}</span>
                        </div>

                        <input
                            type="radio"
                            name="gender"
                            value={option.value}
                            checked={selectedGender === option.value}
                            onChange={(e) => setSelectedGender(e.target.value)}
                            className="form-radio accent-white"
                        />
                    </label>
                ))}
            </div>

            <div className="flex justify-between mt-6 gap-4">
                <button className="flex w-full sm:w-50 rounded-2xl border-2 border-gray-400 text-gray-400 py-2 px-4">
                    <div>
                        <img src="/profile+.svg" alt="Add" className="w-5 h-5" />
                    </div>
                    <div className="flex items-center mx-2">Add a loved one</div>
                </button>

                <button className="flex w-full sm:w-50 rounded-2xl border border-gray-300 text-gray-400 py-3 px-4 bg-[#bfd4e9] justify-center items-center shadow-lg" onClick={handleMakeAppointment}>
                    <div className="text-[#14235C]">Continue</div>
                </button>
            </div>
        </div>
    );
}
