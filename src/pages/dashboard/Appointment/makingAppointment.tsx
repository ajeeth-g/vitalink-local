import Button from '@/components/ui/Button';
import Icon from '@/components/widgets/Icon';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { specialistsArr } from '../../../pages/dashboard/appointments/constant';
import type { Specialist } from '../../../pages/dashboard/appointments/types';
import { Breadcrumbs } from '@/components/ui';

interface GenderOption {
    label: string;
    value: string;
    icon: string;
}

const genderOptions: GenderOption[] = [
    {
        label: 'Ismael Diallo',
        value: 'You',
        icon: '/profile.svg',
    },
    {
        label: 'Amadou Diallo',
        value: 'Your child 1',
        icon: '/profile.svg',
    },
    {
        label: 'Amadou Diallo',
        value: 'Your child 2',
        icon: '/profile.svg',
    },
    {
        label: 'Amadou Diallo',
        value: 'Your child 3',
        icon: '/profile.svg',
    },
];

export default function MakingAppointment() {
    const navigate = useNavigate();
    const [selectedGender, setSelectedGender] = useState('');
    const { id } = useParams();
    console.log(id)

    const [specialist, setSpecialist] = useState<Specialist | null>(null);
    console.log(specialist)
    const handleMakeAppointment = () => {
        navigate(`/dashboard/category/${id}`);
    };

    const handleMakeAppointments = () => {
        navigate(`/dashboard/medical-file-create-1/${id}`);
    };

    useEffect(() => {
        const specialist = specialistsArr.find((specialist: any) => specialist.id === Number(id));
        if (specialist) {
            setSpecialist(specialist);
        }
    }, [id]);

    useEffect(() => {
        const specialist = specialistsArr.find((specialist: any) => specialist.id === Number(id));
        if (specialist) {
            setSpecialist(specialist);
        }
    }, [id]);
    return (
        <div className="">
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

            <div className="text-[20px] sm:text-[20px] text-[#14235C] mb-2 mt-10 tracking-wide font-[400]">
                Who are you making this appointment for
            </div>

            <div className="w-full grid grid-flow-col grid-rows-2 gap-2 sm:grid grid-flow-col grid-rows-2 gap-2 ">

                {genderOptions.map((option) => (
                    <label
                        key={option.value}
                        className={`lg:w-full w-[454px] h-[86px] mt-3 rounded-[8px] py-2 px-4 flex justify-between items-center cursor-pointer border-2 border-gray-200 
              ${selectedGender === option.value
                                ? 'bg-[#bfd4e9] text-[#93AFA8]'
                                : 'bg-white text-[#93AFA8]'
                            }`}
                    >
                        <div className="flex gap-[12px]">
                            <div className="flex  text-[15px] sm:text-[15px] w-[32px] h-[32px] ">
                                <img
                                    src={option.icon}
                                    alt={option.label}
                                    className=""
                                />
                            </div>
                            <div className='flex flex-col justify-center'>
                                <div className='font-[500] text-[16px] text-[#14235C]'>{option.label}</div>
                                <div className='font-[400] text-[14px] text-[#93AFA8]'>{option.value}</div>
                            </div>
                        </div>

                        <input
                            type="radio"
                            name="gender"
                            value={option.value}
                            checked={selectedGender === option.value}
                            onChange={(e) => setSelectedGender(e.target.value)}
                            className="form-radio accent-white text-[15px] sm:text-[15px]"
                        />
                    </label>
                ))}
            </div>

            <div className="flex justify-between mt-6 gap-4 ">
                <button className="flex w-full sm:w-50 rounded-2xl border-2 border-gray-400 text-gray-400 py-2 px-4  left-0 bottom-0 ml-2 mb-2" onClick={handleMakeAppointments}>
                    <div className='flex items-center justify-center'>
                        <img src="/profile+.svg" alt="Add" className="w-5 h-5 " />
                    </div>
                    <div className="flex items-center justify-center mx-2 text-[16px] sm:text-[16px] tracking-wide font-[500]">Add a loved one</div>
                </button>

                <button className="flex w-[174px] h-[56px] rounded-[16px] text-gray-400 py-3 px-4 bg-[#90B0D8] justify-center items-center shadow-lg right-0 bottom-0 mr-2 mb-2" onClick={handleMakeAppointment}>
                    <div className="text-[#14235C] text-[20px] sm:text-[20px] tracking-wide">Continue</div>
                </button>
            </div>
        </div>
    );
}
