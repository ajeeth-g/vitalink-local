import { useNavigate } from 'react-router-dom';
import { Logo, TermsAndConditions } from '@/components/widgets';
import { Button } from '@/components/ui';

export default function UserType() {

    const navigate = useNavigate();

    const handlePatientClick = () => {
        navigate('/login?type=patient');
    }

    const handleSpecialistClick = () => {
        navigate('/login?type=specialist');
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
                        <img src="/people.svg" alt="People" />
                        <h5 className='mb-4'>Who are you?</h5>
                        <div className='flex flex-col gap-2 w-full px-8'>
                            <Button onClick={handlePatientClick} variant='secondary' className='w-full'>
                                <img width={18} height={18} src="/Person.svg" alt="Patient" />
                                <span>I am a patient</span>
                            </Button>
                            <Button onClick={handleSpecialistClick} variant='primary' className='w-full'>
                                <img width={18} height={18} src="/Medical.svg" alt="Specialist" />
                                <span>I am a specialist</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
} 