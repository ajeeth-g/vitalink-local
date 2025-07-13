import { Button, Input } from "@/components/ui";
import { Logo, TermsAndConditions } from "@/components/widgets";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

type ForgotPasswordForm = {
    email: string;
}

export default function ForgotPassword() {

    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, watch } = useForm<ForgotPasswordForm>();

    const [isUpdatePasswordBtnLoading, setIsUpdatePasswordBtnLoading] = useState(false);

    const onSubmit = () => {
        setIsUpdatePasswordBtnLoading(true);

        setTimeout(() => {
            setIsUpdatePasswordBtnLoading(false);
            navigate('/verify-otp', { state: { redirectTo: '/update-password'}});
        }, 2000);
    }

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
                                label='Email/Mobile Number'
                                placeholder="Your Email or Mobile Number"
                                type='email' 
                                {...register('email', { 
                                    required: 'Email/Mobile number is required', 
                                    validate: validateEmailOrPhone 
                                })}
                                autoFocus={true}
                            />
                            {errors.email && <span className='text-xs text-red-500'>{errors.email.message}</span>}

                            <Button type='submit' variant='primary' className='w-full mt-8' isLoading={isUpdatePasswordBtnLoading}>
                                <span>Continue</span>
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
} 