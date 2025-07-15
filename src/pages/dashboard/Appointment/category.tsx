import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Specialist } from '../appointments/types';
import { categoryOptions, specialistsArr, symptomsOptions } from '../appointments/constant';
import { Icon, LargeChip } from '@/components/widgets';
import { Button, TextArea } from '@/components/ui';
import { Chip } from '@/components/widgets/Chip';

export default function Category() {
    const navigate = useNavigate();

    const [selectedSymptom, setSelectedSymptom] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');


    const { id } = useParams();

    const [specialist, setSpecialist] = useState<Specialist | null>(null);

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

            {/* Have you ever been to Soviet? */}
            <div className='flex flex-col gap-2'>
                <p>Have you ever been to Soviet?</p>
                <div className='flex gap-2 mt-2'>
                    <Button onClick={() => setSelectedSymptom('yes')} variant='secondary'>
                        Yes
                    </Button>
                    <Button onClick={() => setSelectedSymptom('no')} variant='primary'>
                        No
                    </Button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:grid grid-cols-2 mt-8 gap-4">

                {/* Select the category */}
                <div className='flex flex-col gap-2'>
                    <p>Select the category</p>
                    <div className='flex flex-col gap-2'>
                    {categoryOptions.map((option) => (
                        <LargeChip value={option.name} selected={selectedCategory === option.name} onClick={() => setSelectedCategory(option.name)}>
                            {option.name}
                        </LargeChip>
                    ))}
                    </div>
                </div>

                {/* How are you feeling today? */}
                <div className='flex flex-col gap-2'>
                    <p className='font-semibold'>How are you feeling today?</p>
                    <div className="flex flex-wrap gap-2 bg-white p-4 rounded-lg">
                        {symptomsOptions.map((option) => (
                            <Chip value={option.name} selected={selectedSymptom === option.name} onClick={() => setSelectedSymptom(option.name)}>
                                {option.name}
                            </Chip>
                        ))}
                    </div>
                    <div className='flex flex-col gap-2 mt-2'>
                        <p className='font-semibold'>Comment</p>
                        <TextArea
                            placeholder='Reason for consultation: persistent headache for 3 days, accompanied by dizziness and nausea. Symptoms: moderate to intense headaches, not relieved by paracetamol. Dizziness in standing position. Nausea without vomiting. Pas of fever'
                            value={''}
                            onChange={() => { }}
                        />
                    </div>
                </div>

            </div>


            <div className="flex justify-end mt-8">
                <Button onClick={handleMakeAppointment}>
                    Continue
                </Button>
            </div>
        </div>




















    );
}
