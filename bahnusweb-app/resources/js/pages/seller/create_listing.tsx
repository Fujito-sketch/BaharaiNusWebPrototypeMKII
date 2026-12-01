interface ListingData {
    title: string;
    fish_type: string;
    weight: number;
    price: number;
    date: string;
    location_name: string;
    location_link: string;
}

import { AppHeader } from '@/components/app-header';
import Heading from '@/components/heading';
//#003647 bg
//#38788B button

import { Card, CardHeader, CardContent, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { ImageCard } from '@/components/ui/imagecard';
import { SidebarHeader, SidebarInput } from '@/components/ui/sidebar';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Sidebar } from 'lucide-react';

export default function Create_Listing() {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className='min-h-screen background-primary'>
            <Head title="Create a new listing">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex flex-wrap gap-4 p-4">
                <Card className='background-secondary p-4'>
                    <CardContent>
                        <CardHeader>
                            <Heading title="Create a new listing"></Heading>
                        </CardHeader>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
