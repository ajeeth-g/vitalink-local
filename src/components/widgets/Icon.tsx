interface IconProps {
    src: string;
    alt: string;
    className?: string;
}

export default function Icon({ src, alt, className }: IconProps) {
    return (
        <div className='cursor-pointer'>
            <img src={src} alt={alt} className={className} />
        </div>
    );
}