import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Specialist } from '../appointments/types';
import { specialistsArr } from '../appointments/constant';
import { Icon } from '@/components/widgets';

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
        label: 'Child',
    },
    {
        label: 'Child',
    },
    {
        label: 'Child',
    },
    {
        label: 'Child',
    }, {
        label: 'Child',
    }, {
        label: 'Child',
    },
    {
        label: 'Child',
    },
    {
        label: 'Child',
    },
    {
        label: 'Child',
    },
    {
        label: 'Child',
    },

];

export default function Category() {
    const navigate = useNavigate();

    const [selectedGender, setSelectedGender] = useState('');
    const [selected, setSelected] = useState('yes')
    const { id } = useParams();
    console.log(id)

    const [specialist, setSpecialist] = useState<Specialist | null>(null);
    console.log(specialist)
    const handleMakeAppointment = () => {
        navigate(`/dashboard/date-appointment/${id}`);
    };
    useEffect(() => {
        const specialist = specialistsArr.find((specialist: any) => specialist.id === Number(id));
        if (specialist) {
            setSpecialist(specialist);
        }
    }, [id]);


    return (
        <div className="">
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
            <div className='w-[445px] h-[112px]'>
                <div className="text-[15px] sm:text-[15px] text-[#14235C] mb-2 tracking-wide">
                    Have you ever been to Soviet?
                </div>
                <div className='flex gap-[16px] w-[164px] h-[48px]'>
                    <button className={`flex w-[72px] h-[48px] rounded-[100px] border border-gray-300 text-gray-400 py-3 px-4 ${selected == 'yes' ? 'bg-[#bfd4e9]' : ''} justify-center items-center`} onClick={() => setSelected('yes')}>
                        <div className={`${selected == 'yes' ? 'text-[#14235C]' : 'text-gray-400'} text-[14px] sm:text-[15px] tracking-wide font-[400]`}>Yes</div>
                    </button>
                    <button className={`flex w-[72px] h-[48px] rounded-[100px] border border-gray-300 py-3 ${selected != 'yes' ? 'bg-[#bfd4e9]' : ''} justify-center items-center`} onClick={() => setSelected('no')}>
                        <div className={`${selected != 'yes' ? 'text-[#14235C]' : 'text-gray-400'} text-[14px] sm:text-[15px] tracking-wide font-[400]`}>No</div>
                    </button>
                </div>

            </div>

            <div className="flex flex-col lg:flex-row   lg:grid grid-cols-2 " >
                <div className='h-[330px] gap-[16px] pt-[10px] pr-[16px] pb-[10px] pl-[16px]'>
                    <div className='text-[#14235C] text-[16px] sm:text-[16px] w-[453px] h-[44px] tracking-wide font-[400]'>
                        Select the category
                    </div>
                    {genderOptions.map((option) => (
                        <>
                            <button className=" flex w-full sm:full rounded-[12px] border border-[#BFD4E9] text-gray-400 py-3 px-4 bg-white justify-center items-center mb-2 text-[15px] sm:text-[15px] w-[454px] h-[55px]" >
                                <div className="text-[#14235C] tracking-wide">{option.label}</div>
                            </button>
                        </>
                    ))}
                </div>


                <div className='h-[330px] gap-[16px] pt-[10px] pr-[16px] pb-[10px] pl-[16px]'>
                    <div className='text-[#14235C] text-[16px] sm:text-[16px] w-[453px] h-[44px] tracking-wide font-[500]'>
                        How are you feeling today?
                    </div>
                    <div className="flex flex-wrap bg-white gap-[10px] p-[14px] rounded-[12px]  p-[14px] gap-[10px]">
                        {genderOption.map((option) => (
                            <div className="mt-2">
                                <button type="button" className=" h-[32px] bg-white  border-2 border-[#BFD4E9] font-medium rounded-[12px] text-[15px] sm:text-[15px] text-[#14235C] px-5 py-2.5 flex justify-center items-center font-[400]">
                                    {option.label}
                                </button>

                            </div>
                        ))}
                    </div>
                    <div className="mt-2">
                        <div className="flex gap-4  h-[23px]">
                            <div className="text-[17px] lg:text-[17px] text-[#14235C] tracking-wide font-[500]">Comment</div>
                        </div>
                        <div className=" rounded-xl bg-white  mt-2 rounded-[8px]">

                            <div className=' py-2 px-4 text-[15px] sm:text-[15px] text-gray-200 tracking-wide text-[#14235C]'>
                                Reason for consultation: persistent headache for 3 days, accompanied by dizziness and nausea. Symptoms: moderate to intense headaches, not relieved by paracetamol. Dizziness in standing position. Nausea without vomiting. Pas of fever
                            </div>
                        </div>
                    </div>
                </div>

            </div>


            <div className=" bottom-0 right-4 ">
                <button
                    className="w-[174px] h-[56px] rounded-[16px] bg-[#90B0D8] text-[#14235C] text-[20px] sm:text-[20px] tracking-wide shadow-lg flex justify-center items-center"
                    onClick={handleMakeAppointment}
                >
                    Continue
                </button>
            </div>

        </div>




















    );
}
