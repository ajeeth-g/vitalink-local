import { useState } from "react";

export interface InputProps {
    className?: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    id?: string;
    type?: string;
    suffixIcon?: React.ReactNode;
    onSuffixClick?: () => void;
    autoFocus?: boolean;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export default function Input({ className, placeholder, value, onChange, label, id, type, suffixIcon, onSuffixClick, autoFocus = false, onKeyDown, ...rest }: InputProps) {
    const [inputValue, setInputValue] = useState(value);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        onChange?.(e);
    }

    return (
        <div className='flex flex-col gap-1 w-full mt-4'>
            <label htmlFor={id} className='text-sm font-normal'>{label}</label>
            <div className='relative'>
                <input
                    className={`border border-gray-300 rounded-md p-2 bg-white w-full shadow-[inset_2px_2px_0_#eee] placeholder:text-sm focus:outline-[#8da9a2] ${
                        suffixIcon ? 'pr-10' : ''
                    } ${className}`}
                    placeholder={placeholder}
                    value={inputValue}
                    onChange={handleChange}
                    id={id}
                    type={type}
                    autoFocus={autoFocus}
                    onKeyDown={onKeyDown}
                    {...rest}
                />
                {suffixIcon && (
                    <button
                        type="button"
                        onClick={onSuffixClick}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                    >
                        {suffixIcon}
                    </button>
                )}
            </div>
        </div>
    );
}