import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Logo from '../components/Logo';
import TermsAndConditions from '../components/widgets/TermsAndConditions';

export default function Register() {

    const navigate = useNavigate();

    const handleRegister = () => {
        navigate('/registered');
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
                    <div className='flex flex-col items-center w-4/5 md:w-2/3'>
                        <Input label='Your NIN (identification number)' type='text' placeholder='07xx' />
                        <Input label='First name & Last name' type='text' />
                        <Button onClick={handleRegister} variant='primary' className='w-full mt-8'>
                            <span>Register</span>
                        </Button>
                        <Link className='text-xs text-gray-400 mt-3' to={'/'}>Already have an account? Login!</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}