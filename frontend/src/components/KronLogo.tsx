import Image from 'next/image';

interface KronLogoProps {
    size?: 'sm' | 'md' | 'lg';
}

export function KronLogo({ size = 'md' }: KronLogoProps) {
    const dims = {
        sm: { h: 32, w: 104 },
        md: { h: 48, w: 155 },
        lg: { h: 56, w: 180 },
    }[size];

    return (
        <Image
            src="/kron-logo.png"
            alt="Kron Technologies"
            width={dims.w}
            height={dims.h}
            priority
            className="block h-auto w-auto"
            style={{ height: dims.h, width: 'auto' }}
        />
    );
}