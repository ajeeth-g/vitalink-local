interface IconProps {
    src: string;
    alt: string;
    width?: number;
    height?: number;
}

export default function Icon({ src, alt, width = 22, height = 22 }: IconProps) {
    return (
        <div>
            <img width={width} height={height} src={src} alt={alt} className="cursor-pointer" />
        </div>
    );
}