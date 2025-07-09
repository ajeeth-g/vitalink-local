import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Logo from '../components/Logo';
import Card from '../components/Card';
import TermsAndConditions from '../components/widgets/TermsAndConditions';

export default function Login() {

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
                    <Input label='Your password' type='password' />
                    <div className='flex justify-start w-full'>
                        <Link className='text-xs text-gray-400 mt-1' to={'/forgot-password'}>Forgot password?</Link>
                    </div>
                    <Button onClick={() => {}} variant='primary' className='w-full mt-8'>
                        <span>Login</span>
                    </Button>
                    <Link className='text-xs text-gray-400 mt-3' to={'/register'}>Don't have an account yet? Create One!</Link>
                </div>
            </div>
        </div>
    </div>
  );
} 