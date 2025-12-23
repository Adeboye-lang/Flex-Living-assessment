import mockData from './mock-data.json';
import { HostawayReview, NormalizedReview } from './types';

// In a real app, this might be a database or external API call
// For this assessment, we'll keep "selected" state in memory 
// (Note: This resets on server restart, enabling a file-based approach would be better for persistence but complexity increases)
let selectedReviewIds = new Set<string>();

// Pre-select some high rated ones for demo
mockData.forEach((r) => {
    if (r.rating && r.rating >= 4) {
        selectedReviewIds.add(String(r.id));
    }
});

export async function getReviews(): Promise<NormalizedReview[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const reviews = mockData as HostawayReview[];

    // Filter for guest-to-host only (reviews OF the property)
    const guestReviews = reviews.filter((r) => r.type === 'guest-to-host');

    const normalized: NormalizedReview[] = guestReviews.map((r) => {
        // Calculate rating: Use top-level if available and on 5 scale, 
        // or average of categories (Hostaway usually 10 scale for categories?? -> The mock shows 10 for categories but 5 for top level in one case)
        // The provided mock shows:
        // Case 1: rating: null, categories: { cleanliness: 10 ... }
        // Case 2: rating: 5, categories: { cleanliness: 5 ... }
        // We need to normalize to 5 star scale.

        let finalRating = 0;

        if (r.rating) {
            finalRating = r.rating; // Assume top level is 5-star based on mock (5, 4, 2)
        } else if (r.reviewCategory && r.reviewCategory.length > 0) {
            // Average the categories
            const sum = r.reviewCategory.reduce((acc, cat) => acc + cat.rating, 0);
            const avg = sum / r.reviewCategory.length;
            // If categories are 10-scale (like in the first mock item), divide by 2
            // Heuristic: if any category > 5, assume 10 scale.
            const isTenScale = r.reviewCategory.some(c => c.rating > 5);
            finalRating = isTenScale ? avg / 2 : avg;
        }

        return {
            id: String(r.id),
            listingName: r.listingName,
            guestName: r.guestName,
            date: r.submittedAt,
            rating: Math.round(finalRating * 10) / 10, // Keep 1 decimal
            comment: r.publicReview,
            categories: r.reviewCategory?.map(c => ({
                name: c.category,
                rating: c.rating > 5 ? c.rating / 2 : c.rating
            })) || [],
            channel: r.channel || 'Hostaway',
            source: 'Hostaway',
            isPublic: selectedReviewIds.has(String(r.id))
        };
    });

    return normalized;
}

export async function toggleReviewSelection(id: string, isSelected: boolean) {
    if (isSelected) {
        selectedReviewIds.add(id);
    } else {
        selectedReviewIds.delete(id);
    }
}
