import { Card, CardHeader, CardContent, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { ImageCard } from '@/components/ui/imagecard';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Role_Select() {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className='min-h-screen bg-dark-ocean'>
            <Head title="Select Your Role">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex flex-wrap gap-4">
                <ImageCard src="/images/nelayan-select-card" alt="A" caption="Mountain trail" />
                <ImageCard src="/images/b.jpg" alt="B" caption="Lake sunrise" />
                <ImageCard src="/images/c.jpg" alt="C" caption="Old town" />
            </div>
        </div>
    );
}
