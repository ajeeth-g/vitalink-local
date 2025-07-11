import { useEffect, useRef } from "react";

interface OTPInputParams {
    value: string;
    onChange: (value: string) => void;
    isFocused?: boolean;
    autofocus?: boolean;
}

export default function OTPInput({ value, onChange, isFocused, autofocus }: OTPInputParams) {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isFocused) {
            inputRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <div className='flex gap-2'>
            <input
                className='w-12 h-18 text-center bg-white text-4xl font-semibold rounded-md focus:outline focus:outline-2 outline-[#94afa8]'
                value={value}
                onChange={(e) => onChange(e.target.value)}
                type="number"
                ref={inputRef}
                autoFocus={autofocus}
            />
        </div>
    );
}