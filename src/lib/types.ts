export interface HostawayReviewCategory {
    category: string;
    rating: number;
}

export interface HostawayReview {
    id: number;
    type: string; // "host-to-guest" | "guest-to-host"
    status: string;
    rating: number | null;
    channel?: string;
    publicReview: string;
    reviewCategory?: HostawayReviewCategory[];
    submittedAt: string;
    guestName: string;
    listingName: string;
}

export interface NormalizedReview {
    id: string; // Normalized ID (string)
    listingName: string;
    guestName: string;
    date: string; // ISO Date
    rating: number; // 1-5 scale. Hostaway might be 10 or 5 or null.
    comment: string;
    categories: { name: string; rating: number }[];
    channel: string; // Derived or defaulted (e.g. "Airbnb", "Direct")
    source: 'Hostaway';
    isPublic: boolean; // For our dashboard selection state
}
