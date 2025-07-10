import { useEffect, useState } from "react";
import OTPInput from "./OTPInput";

interface OTPInputGroupParams {
    value: string[];
    onChange: (value: string[]) => void;
}

export default function OTPInputGroup({ value, onChange }: OTPInputGroupParams) {
    const [otpValue, setOtpValue] = useState(value);
    const [nextOtpIndex, setNextOtpIndex] = useState(0);

    useEffect(() => {
        setOtpValue(value);
    }, [value]);

    return (
        <div className='flex gap-4 w-full max-w-full justify-center'>
            {otpValue.map((v, i) => (
                <OTPInput
                    key={i}
                    value={v}
                    onChange={(value) => {
                        const newOtpValue = [...otpValue];
                        newOtpValue[i] = value;
                        setOtpValue(newOtpValue);
                        onChange(newOtpValue);

                        // find next otp index
                        const nextOtpIndex = newOtpValue.findIndex(v => v === '');

                        console.log(nextOtpIndex, newOtpValue);

                        if (nextOtpIndex !== -1) {
                            setNextOtpIndex(nextOtpIndex);
                        }
                    }}
                    isFocused={i === nextOtpIndex}
                    autofocus={i === 0}
                />
            ))}
        </div>
    );
}