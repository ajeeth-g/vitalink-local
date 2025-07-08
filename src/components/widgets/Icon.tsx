interface IconProps {
    src: string;
    alt: string;
}

export default function Icon({ src, alt }: IconProps) {
    return (
        <div>
            <img width={22} height={22} src={src} alt={alt} />
        </div>
    );
}