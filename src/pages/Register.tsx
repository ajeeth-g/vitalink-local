import { Link, useNavigate } from 'react-router-dom';
import { Logo, TermsAndConditions } from '@/components/widgets';
import { Button, Input } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

type RegisterFormData = {
    nin: string;
    fullName: string;
    mobileNumber: string;
};

export default function Register() {

    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>();

    const [isRegisterBtnLoading, setIsRegisterBtnLoading] = useState(false);

    const onSubmit = () => {
        setIsRegisterBtnLoading(true);

        setTimeout(() => {
            setIsRegisterBtnLoading(false);
            navigate('/verify-otp', { state: { redirectTo: '/registered'}});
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

    const validateEmailOrPhone = (value: string) => {
        if (!value) return 'Email or Mobile number is required';
        
        // Remove any spaces for validation
        const cleanValue = value.trim();
        
        // Email validation pattern
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        
        // Phone number validation patterns (Guinea format)
        // Supports formats like: +224 123 456 789, 224123456789, 0123456789
        const phonePatterns = [
            /^\+224\s?\d{3}\s?\d{3}\s?\d{3}$/, // +224 123 456 789
            /^224\d{9}$/, // 224123456789
            /^0\d{9}$/, // 0123456789
            /^\d{10}$/, // 1234567890 (10 digits)
        ];
        
        // Check if it's a valid email
        if (emailPattern.test(cleanValue)) {
            return true;
        }
        
        // Check if it's a valid phone number
        for (const pattern of phonePatterns) {
            if (pattern.test(cleanValue)) {
                return true;
            }
        }
        
        return 'Please enter a valid email address or phone number (Guinea format: +224 123 456 789)';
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
                                label='First name & Last name'
                                placeholder='Name'
                                type='text' {...register('fullName', { required: 'Full name is required' })}
                            />
                            {errors.fullName && <span className='text-xs text-red-500'>{errors.fullName.message}</span>}

                            <Input
                                label='Email/Mobile Number'
                                type='text'
                                placeholder='Your Email or Mobile Number'
                                {...register('mobileNumber', { required: 'Email or Mobile number is required', validate: validateEmailOrPhone })}
                            />
                            {errors.mobileNumber && <span className='text-xs text-red-500'>{errors.mobileNumber.message}</span>}

                            <Button type='submit' variant='primary' className='w-full mt-8' isLoading={isRegisterBtnLoading}>
                                <span>Register</span>
                            </Button>
                        </form>
                        <Link className='text-xs text-gray-400 mt-3' to={'/'}>Already have an account? Login!</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}