interface TextAreaProps {
    placeholder: string;
    value: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    className?: string;
    rows?: number;
}

export default function TextArea({
    placeholder,
    value,
    onChange,
    className,
    rows = 4,
    ...props
}: TextAreaProps) {
    return <textarea placeholder={placeholder} value={value} onChange={onChange} className={`w-full rounded-lg border border-[#BFD4E9] bg-white p-2 text-sm ${className}`} rows={rows} {...props} />;
}