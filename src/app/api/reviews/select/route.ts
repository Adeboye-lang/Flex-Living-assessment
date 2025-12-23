import { NextResponse } from 'next/server';
import { toggleReviewSelection } from '@/lib/hostaway';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { id, isPublic } = body;

        if (!id || typeof isPublic !== 'boolean') {
            return NextResponse.json(
                { error: 'Invalid request body' },
                { status: 400 }
            );
        }

        await toggleReviewSelection(id, isPublic);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error toggling review:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
