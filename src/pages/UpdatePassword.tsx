import { Button, Input } from "@/components/ui";
import { Icon, Logo, TermsAndConditions } from "@/components/widgets";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

type UpdatePasswordForm = {
    password: string;
    confirmPassword: string
    consent: boolean;
}

export default function UpdatePassword() {

    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, watch } = useForm<UpdatePasswordForm>();

    const [showMandatoryRequirements, setShowMandatoryRequirements] = useState(false);

    const [passwordVisible, setPasswordVisible] = useState(false);
    const [passwordFieldType, setPasswordFieldType] = useState<'password' | 'text'>('password');

    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const [confirmPasswordFieldType, setConfirmPasswordFieldType] = useState<'password' | 'text'>('password');

    const [isUpdatePasswordBtnLoading, setIsUpdatePasswordBtnLoading] = useState(false);

    const onSubmit = () => {
        setIsUpdatePasswordBtnLoading(true);

        setTimeout(() => {
            setIsUpdatePasswordBtnLoading(false);
            navigate('/dashboard');
        }, 2000);
    }

    const validatePassword = (value: string) => {
        if (!value) return 'Password is required';
        
        // Check minimum length
        if (value.length < 8) {
            return 'Password must be at least 8 characters long';
        }
        
        // Check for spaces
        if (value.includes(' ')) {
            return 'Password cannot contain spaces';
        }
        
        // Check for at least one uppercase letter
        if (!/[A-Z]/.test(value)) {
            return 'Password must contain at least one uppercase letter';
        }
        
        // Check for at least one lowercase letter
        if (!/[a-z]/.test(value)) {
            return 'Password must contain at least one lowercase letter';
        }
        
        // Check for at least one number
        if (!/\d/.test(value)) {
            return 'Password must contain at least one number';
        }
        
        // Check for Latin letters only (no special characters except allowed ones)
        const latinAndAllowedChars = /^[A-Za-z0-9~!?@#$%^&*_\-+()\[\]{}><\/\\|«'.,:;]+$/;
        if (!latinAndAllowedChars.test(value)) {
            return 'Password can only contain Latin letters, numbers, and allowed special characters';
        }
        
        // Check for at least one special character from the allowed list
        const specialChars = /[~!?@#$%^&*_\-+()\[\]{}><\/\\|«'.,:;]/;
        if (!specialChars.test(value)) {
            return 'Password must contain at least one special character (~!?@#$%^&*_-+()[]{}></\\|«\'.,:;)';
        }
        
        return true;
    };

    const validateConfirmPassword = (value: string) => {
        const password = watch('password');
        if (!value) return 'Please confirm your password';
        if (value !== password) {
            return 'Passwords do not match';
        }
        return true;
    };

    // Password validation for real-time feedback
    const password = watch('password');
    const passwordRequirements = {
        minLength: password && password.length >= 8,
        noSpaces: password && !password.includes(' '),
        hasUppercase: password && /[A-Z]/.test(password),
        hasLowercase: password && /[a-z]/.test(password),
        hasNumber: password && /\d/.test(password),
        hasSpecialChar: password && /[~!?@#$%^&*_\-+()\[\]{}><\/\\|«'.,:;]/.test(password),
        onlyLatinAndAllowed: password && /^[A-Za-z0-9~!?@#$%^&*_\-+()\[\]{}><\/\\|«'.,:;]+$/.test(password)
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
                                label='New password' 
                                type={passwordFieldType} 
                                {...register('password', { 
                                    required: 'Password is required', 
                                    validate: validatePassword 
                                })}
                                suffixIcon={<Icon width={15} src={passwordVisible ? '/eye-open.svg' : '/eye-close.svg'} alt='eye' />}
                                onSuffixClick={() => {
                                    setPasswordVisible(!passwordVisible);
                                    setPasswordFieldType(passwordFieldType === 'password' ? 'text' : 'password');
                                }}
                            />
                            <div className='flex gap-1 items-center mt-2'>
                                <span className={`text-xs ${errors.password ? 'text-red-500 underline' : 'text-gray-400'}`}>Mandatory requirements for a secure password</span>
                                <div onClick={() => setShowMandatoryRequirements(!showMandatoryRequirements)}><Icon width={12} src='/info.svg' alt='info' /></div>
                            </div>

                            {/* Real-time password requirements */}
                            {(errors.password || showMandatoryRequirements) && (
                                <div className='text-xs mt-2 mb-4'>
                                    <div className='space-y-1'>
                                        <div className={`flex items-center ${passwordRequirements.minLength ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className='mr-2'>{passwordRequirements.minLength ? '✓' : '✗'}</span>
                                            <span>At least 8 characters</span>
                                        </div>
                                        <div className={`flex items-center ${passwordRequirements.noSpaces ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className='mr-2'>{passwordRequirements.noSpaces ? '✓' : '✗'}</span>
                                            <span>No spaces</span>
                                        </div>
                                        <div className={`flex items-center ${passwordRequirements.hasUppercase ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className='mr-2'>{passwordRequirements.hasUppercase ? '✓' : '✗'}</span>
                                            <span>At least one uppercase letter</span>
                                        </div>
                                        <div className={`flex items-center ${passwordRequirements.hasLowercase ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className='mr-2'>{passwordRequirements.hasLowercase ? '✓' : '✗'}</span>
                                            <span>At least one lowercase letter</span>
                                        </div>
                                        <div className={`flex items-center ${passwordRequirements.hasNumber ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className='mr-2'>{passwordRequirements.hasNumber ? '✓' : '✗'}</span>
                                            <span>At least one number</span>
                                        </div>
                                        <div className={`flex items-center ${passwordRequirements.hasSpecialChar ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className='mr-2'>{passwordRequirements.hasSpecialChar ? '✓' : '✗'}</span>
                                            <span>At least one special character</span>
                                        </div>
                                        <div className={`flex items-center ${passwordRequirements.onlyLatinAndAllowed ? 'text-green-600' : 'text-red-500'}`}>
                                            <span className='mr-2'>{passwordRequirements.onlyLatinAndAllowed ? '✓' : '✗'}</span>
                                            <span>Only Latin letters and allowed characters</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <Input 
                                label='Confirm password' 
                                type={confirmPasswordFieldType} 
                                {...register('confirmPassword', { 
                                    required: 'Confirm password is required', 
                                    validate: validateConfirmPassword 
                                })}
                                suffixIcon={<Icon width={15} src={confirmPasswordVisible ? '/eye-open.svg' : '/eye-close.svg'} alt='eye' />}
                                onSuffixClick={() => {
                                    setConfirmPasswordVisible(!confirmPasswordVisible);
                                    setConfirmPasswordFieldType(confirmPasswordFieldType === 'password' ? 'text' : 'password');
                                }}
                            />
                            {errors.confirmPassword && <span className='text-xs text-red-500'>{errors.confirmPassword.message}</span>}

                            <Button type='submit' variant='primary' className='w-full mt-8' isLoading={isUpdatePasswordBtnLoading}>
                                <span>Update</span>
                            </Button>
                            <div className='flex mt-4 gap-2 items-start p-2'>
                                <input type="checkbox" className='mt-1 cursor-pointer' {...register('consent', { required: 'Consent is required' })} />
                                <p className='text-xs text-gray-400'>
                                    I consent to the collection, storage, and processing of my personal data in accordance with the Privacy Policy.
                                    My data will be used exclusively for the provision of services, improving the operation of the service, and complying with legal obligations.
                                    {errors.consent && <p><span className='text-xs text-red-500'>{errors.consent.message}</span></p>}
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
} 