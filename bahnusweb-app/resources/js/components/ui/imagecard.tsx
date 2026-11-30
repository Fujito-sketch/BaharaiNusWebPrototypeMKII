import { Card, CardContent } from '@/components/ui/card';

type ImageCardProps = {
    src: string;
    alt: string;
    caption: string;
};

export function ImageCard({ src, alt, caption }: ImageCardProps) {
    return (
        <Card className="group relative aspect-[3/4] w-64 shrink-0 overflow-hidden border-0">
            <img
                src={src}
                alt={alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Gradient: transparent at the top, increasingly opaque toward the bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80" />

            <CardContent className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-lg font-semibold text-white">{caption}</p>
            </CardContent>
        </Card>
    );
}