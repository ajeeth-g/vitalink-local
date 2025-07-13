import { useLocation, useNavigate } from 'react-router-dom';
import { Logo, OTPInputGroup, TermsAndConditions } from '@/components/widgets';
import { Button } from '@/components/ui';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

type VerifyOTPFormData = {
    otp: string;
};

export default function VerifyOTP() {

    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = location.state?.redirectTo || '/dashboard';

    const { register, handleSubmit, formState: { errors }, setValue, watch, trigger } = useForm<VerifyOTPFormData>({
        defaultValues: {
            otp: ''
        }
    });

    const [isRegisterBtnLoading, setIsRegisterBtnLoading] = useState(false);

    const onSubmit = () => {
        setIsRegisterBtnLoading(true);

        setTimeout(() => {
            setIsRegisterBtnLoading(false);
            navigate(redirectTo);
        }, 2000);
    }

    const validateOTP = (value: string) => {
        if (!value) return 'OTP is required';
        if (value.length !== 5) return 'OTP must be exactly 5 digits';
        if (value !== '00000') return 'The code entered is incorrect. Please enter the correct code or request a new one.';
        return true;
    };

    const handleOTPChange = async (value: string[]) => {
        // Join the OTP digits into a single string
        const otpString = value.join('').slice(0, 5);
        setValue('otp', otpString);
    };

    // Watch the OTP value from the form
    const otpValue = watch('otp') || '';

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 h-screen'>
            {/* LEFT PANEL */}
            <div className='bg-[#14235c] hidden md:block md:col-span-1 flex flex-col items-center justify-between p-40'>
                <TermsAndConditions />
            </div>

            {/* RIGHT PANEL */}
            <div className='bg-[#edf8f9] col-span-1 flex flex-col py-16'>
                <div className='flex flex-col items-center justify-center h-full w-full'>
                    <Logo />
                    <div className='flex flex-col items-center w-4/5 md:w-2/3 mt-20'>
                        <form className='w-full text-center' onSubmit={handleSubmit(onSubmit)}>
                            <p className='mb-4 text-sm'>Please enter the 5 digits of the SMS or Email</p>
                            <div className='flex gap-2 mt-5 mb-5 w-full justify-center'>
                                <OTPInputGroup 
                                    value={otpValue.split('').slice(0, 5).concat(Array(5).fill('')).slice(0, 5)}
                                    onChange={handleOTPChange}
                                />
                            </div>
                            {/* Hidden input for form registration */}
                            <input
                                type="hidden"
                                {...register('otp', { 
                                    required: 'OTP is required',
                                    validate: validateOTP
                                })}
                            />
                            {errors.otp && (
                                <span className='text-xs text-red-500 block mt-2 mb-2'>{errors.otp.message}</span>
                            )}
                            <p className='mb-4 text-sm'>Didn't receive the code? Request a new one</p>
                            <Button 
                                type='submit' 
                                variant='primary' 
                                className='w-full mt-20' 
                                isLoading={isRegisterBtnLoading}
                            >
                                <span>Continue</span>
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}