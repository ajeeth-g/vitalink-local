import { Button } from '@/components/ui';
import { Logo, TermsAndConditions } from '@/components/widgets';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Registered() {

    const navigate = useNavigate();
    const [isCreateMedicalFileLaterBtnLoading, setIsCreateMedicalFileLaterBtnLoading] = useState(false);

    const handleCreateMedicalLater = () => {
        setIsCreateMedicalFileLaterBtnLoading(true);

        setTimeout(() => {
            setIsCreateMedicalFileLaterBtnLoading(false);
            navigate('/dashboard');
        }, 2000);
    }

    const handleCreateMedicalFile = () => {
        navigate('/medical-file');
    }

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 h-screen'>
            {/* LEFT PANEL */}
            <div className='bg-[#14235c] hidden md:block md:col-span-1 flex flex-col items-center justify-between p-40'>
                <TermsAndConditions />
            </div>

            {/* RIGHT PANEL */}
            <div className='bg-[#edf8f9] col-span-1 flex flex-col py-16'>
                <div className='flex flex-col items-center justify-evenly h-full w-full'>
                    <Logo />
                    <div className='flex flex-col items-center md:w-2/3'>
                        <p className='mb-4 text-sm'>You have been successfully registered!</p>
                        <img src="/Registered.svg" alt="People" />
                        <p className='text-sm text-center mt-8 w-2/3'>You can log in to your account and start working with medical records</p>
                        <div className='flex flex-col gap-2 w-full px-8 mt-8'>
                            <Button onClick={handleCreateMedicalFile} variant='primary' className='w-full'>
                                <img width={18} height={18} src="/Person.svg" alt="Patient" />
                                <span>Create my medical file now</span>
                            </Button>
                            <Button onClick={handleCreateMedicalLater} variant='secondary' className='w-full' isLoading={isCreateMedicalFileLaterBtnLoading}>
                                <img width={18} height={18} src="/Medical.svg" alt="Specialist" />
                                <span>Create my medical file later</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
} 