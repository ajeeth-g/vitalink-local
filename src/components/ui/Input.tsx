import { useState } from "react";

export interface InputProps {
    className?: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    id?: string;
    type?: string;
}

export default function Input({ className, placeholder, value, onChange, label, id, type, ...rest }: InputProps) {
    const [inputValue, setInputValue] = useState(value);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        onChange?.(e);
    }

    return (
        <div className='flex flex-col gap-1 w-full mt-4'>
            <label htmlFor={id} className='text-sm font-normal'>{label}</label>
            <input
                className={`border border-gray-300 rounded-md p-2 bg-white ${className}`}
                placeholder={placeholder}
                value={inputValue}
                onChange={handleChange}
                id={id}
                type={type}
                {...rest}
            />
        </div>
    );
}