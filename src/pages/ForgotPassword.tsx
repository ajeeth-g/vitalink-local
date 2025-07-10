import { Button, Input } from "@/components/ui";
import { Icon, Logo, TermsAndConditions } from "@/components/widgets";

export default function ForgotPassword() {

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
                    <Input label='New password' type='password' />
                    <div className='flex justify-start w-full'>
                        <span className='text-xs text-gray-400 mt-1'>
                            <div className='flex gap-1 items-center'>
                                Mandatory requirements for a secure password
                                <Icon width={12} src='/info.svg' alt='info' />
                            </div>
                        </span>
                    </div>
                    <Input label='Confirm password' type='password' />
                    <Button onClick={() => {}} variant='primary' className='w-full mt-8'>
                        <span>Login</span>
                    </Button>
                    <div className='flex mt-4 gap-2 items-start p-2'>
                        <input type="checkbox" className='mt-1' />
                        <p className='text-xs text-gray-400'>I consent to the collection, storage, and processing of my personal data in accordance with the Privacy Policy. My data will be used exclusively for the provision of services, improving the operation of the service, and complying with legal obligations.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
} 