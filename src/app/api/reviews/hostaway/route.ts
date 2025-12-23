import { NextResponse } from 'next/server';
import { getReviews } from '@/lib/hostaway';

export async function GET() {
    try {
        const reviews = await getReviews();
        return NextResponse.json({
            status: 'success',
            result: reviews
        });
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return NextResponse.json(
            { error: 'Failed to fetch reviews' },
            { status: 500 }
        );
    }
}
