'use client';

import { useEffect, useState } from 'react';
import { NormalizedReview } from '@/lib/types';
import ReviewCard from '@/components/ReviewCard';

// Utility to get unique values
const getUniqueValues = (items: NormalizedReview[], key: keyof NormalizedReview) => {
    const values = items.map(item => item[key]);
    return Array.from(new Set(values));
};

export default function AdminDashboard() {
    const [reviews, setReviews] = useState<NormalizedReview[]>([]);
    const [loading, setLoading] = useState(true);

    // Filter States
    const [filterRating, setFilterRating] = useState<number>(0);
    const [filterListing, setFilterListing] = useState<string>('all');
    const [filterChannel, setFilterChannel] = useState<string>('all');
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const res = await fetch('/api/reviews/hostaway');
            const data = await res.json();
            if (data.status === 'success') {
                setReviews(data.result);
            }
        } catch (error) {
            console.error('Failed to load reviews', error);
        } finally {
            setLoading(false);
        }
    };

    const togglePublic = async (id: string, isPublic: boolean) => {
        setReviews((prev) =>
            prev.map((r) => (r.id === id ? { ...r, isPublic } : r))
        );
        try {
            await fetch('/api/reviews/select', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, isPublic }),
            });
        } catch (error) {
            console.error('Failed to save selection', error);
        }
    };

    // Filter Logic
    const filteredReviews = reviews.filter((r) => {
        const matchesRating = r.rating >= filterRating;
        const matchesListing = filterListing === 'all' || r.listingName === filterListing;
        const matchesChannel = filterChannel === 'all' || r.channel === filterChannel;
        return matchesRating && matchesListing && matchesChannel;
    });

    // Sort Logic
    const sortedReviews = [...filteredReviews].sort((a, b) => {
        switch (sortOrder) {
            case 'newest':
                return new Date(b.date).getTime() - new Date(a.date).getTime();
            case 'oldest':
                return new Date(a.date).getTime() - new Date(b.date).getTime();
            case 'highest':
                return b.rating - a.rating;
            case 'lowest':
                return a.rating - b.rating;
            default:
                return 0;
        }
    });

    // Derived Analytics (based on current filters, allowing "Per Property" view)
    const averageRating =
        sortedReviews.length > 0
            ? (sortedReviews.reduce((acc, r) => acc + r.rating, 0) / sortedReviews.length).toFixed(1)
            : '0.0';

    const publicCount = sortedReviews.filter((r) => r.isPublic).length;

    const uniqueListings = getUniqueValues(reviews, 'listingName') as string[];
    const uniqueChannels = getUniqueValues(reviews, 'channel') as string[];

    return (
        <div className="space-y-8">
            {/* Header & Stats */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900">Property Reviews</h2>
                    <p className="text-slate-500 mt-2">Manage and curate guest feedback.</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 min-w-[140px]">
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                            {filterListing !== 'all' ? 'Property Avg' : 'Global Avg'}
                        </p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">{averageRating} ★</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 min-w-[140px]">
                        <p className="text-xs text-slate-400 uppercase font-semibold">Visible</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">{publicCount} <span className="text-sm text-slate-400 font-normal">/ {sortedReviews.length}</span></p>
                    </div>
                </div>
            </div>

            {/* Control Bar */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4 md:space-y-0 md:flex md:items-center md:gap-4 flex-wrap">

                {/* Listing Filter */}
                <div className="flex-1 min-w-[200px]">
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Property</label>
                    <select
                        value={filterListing}
                        onChange={(e) => setFilterListing(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 p-2.5"
                    >
                        <option value="all">All Properties</option>
                        {uniqueListings.map(l => (
                            <option key={l} value={l}>{l}</option>
                        ))}
                    </select>
                </div>

                {/* Channel Filter */}
                <div className="min-w-[150px]">
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Channel</label>
                    <select
                        value={filterChannel}
                        onChange={(e) => setFilterChannel(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 p-2.5"
                    >
                        <option value="all">All Channels</option>
                        {uniqueChannels.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                {/* Rating Filter */}
                <div className="min-w-[150px]">
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Min Rating</label>
                    <select
                        value={filterRating}
                        onChange={(e) => setFilterRating(Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 p-2.5"
                    >
                        <option value={0}>Any Rating</option>
                        <option value={5}>5 Stars Only</option>
                        <option value={4}>4+ Stars</option>
                        <option value={3}>3+ Stars</option>
                    </select>
                </div>

                {/* Sort */}
                <div className="min-w-[150px]">
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Sort By</label>
                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value as any)}
                        className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 p-2.5"
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="highest">Highest Rated</option>
                        <option value="lowest">Lowest Rated</option>
                    </select>
                </div>
            </div>

            {/* List */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedReviews.map((review) => (
                        <ReviewCard
                            key={review.id}
                            review={review}
                            onTogglePublic={togglePublic}
                        />
                    ))}
                    {sortedReviews.length === 0 && (
                        <div className="col-span-full text-center py-20 text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                            No reviews match your filters.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
