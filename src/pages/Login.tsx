import { Link, useNavigate } from 'react-router-dom';
import { Icon, Logo, TermsAndConditions } from '@/components/widgets';
import { Button, Input, Tooltip } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

type LoginFormData = {
    nin: string;
    password: string;
};

export default function Login() {

    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();
    const navigate = useNavigate();
    
    const [isLoginBtnLoading, setIsLoginBtnLoading] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [passwordFieldType, setPasswordFieldType] = useState<'password' | 'text'>('password');

    const onSubmit = (data: LoginFormData) => {
        console.log(data);

        setIsLoginBtnLoading(true);

        setTimeout(() => {
            setIsLoginBtnLoading(false);
            navigate('/dashboard');
        }, 2000);
    }

    const validateNINOrPassport = (value: string) => {
        if (!value) return 'NIN or Passport is required';
        
        // Remove any spaces or dashes for validation
        const cleanValue = value.replace(/[\s-]/g, '');
        
        // Check if it's a 16-digit NIN
        const ninPattern = /^\d{16}$/;
        if (ninPattern.test(cleanValue)) {
            return true;
        }
        
        // Check if it's a passport (1 letter + 8 digits)
        const passportPattern = /^[A-Z]\d{8}$/;
        if (passportPattern.test(cleanValue)) {
            return true;
        }
        
        return 'Please enter a valid 16-digit NIN or Passport (e.g., A12345678)';
    };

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
                        <form className='w-full' onSubmit={handleSubmit(onSubmit)}>
                            <Input
                                autoFocus={true}
                                label='NIN/Passport Number'
                                type='text'
                                placeholder='Your NIN or Passport Number'
                                {...register('nin', { required: 'NIN or Passport is required', validate: validateNINOrPassport })}
                            />
                            {errors.nin && <span className='text-xs text-red-500'>{errors.nin.message}</span>}

                            <Input
                                label='Password'
                                placeholder='Your password'
                                type={passwordFieldType}
                                suffixIcon={<Icon width={15} src={passwordVisible ? '/eye-open.svg' : '/eye-close.svg'} alt='eye' />}
                                onSuffixClick={() => {
                                    setPasswordVisible(!passwordVisible);
                                    setPasswordFieldType(passwordFieldType === 'password' ? 'text' : 'password');
                                }}
                                {...register('password', { required: 'Password is required' })}
                            />
                            {errors.password && <span className='text-xs text-red-500'>{errors.password.message}</span>}


                            <div className='flex justify-start w-full'>
                                <Link className='text-xs text-gray-400 mt-2' to={'/forgot-password'}>
                                    <div className='flex gap-1 items-center'>
                                        Forgot password?
                                        <Tooltip text='Click here to reset your password using your registered email or phone number.'>
                                            <Icon width={12} src='/info.svg' alt='info' />
                                        </Tooltip>
                                    </div>
                                </Link>
                            </div>
                            <Button type='submit' variant='primary' className='w-full mt-8 mb-1' isLoading={isLoginBtnLoading}>
                                <span>Login</span>
                            </Button>
                        </form>
                        <Link className='text-xs text-gray-400 mt-2' to={'/register'}>Don't have an account yet? Create One!</Link>
                    </div>
                </div>
            </div>
        </div>
    );
} 