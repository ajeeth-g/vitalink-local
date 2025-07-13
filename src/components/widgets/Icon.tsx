interface IconProps {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
}

export default function Icon({ src, alt, width = 22, height = 22, className }: IconProps) {
    return (
        <div className='cursor-pointer'>
            <img width={width} height={height} src={src} alt={alt} className={className} />
        </div>
    );
}