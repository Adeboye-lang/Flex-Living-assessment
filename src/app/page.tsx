'use client';

import { useEffect, useState } from 'react';
import { NormalizedReview } from '@/lib/types';

export default function PublicPropertyPage() {
  const [reviews, setReviews] = useState<NormalizedReview[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you'd likely fetch from a specific public endpoint or with ?public=true
    // Here we fetch all and filter client side for the demo
    fetch('/api/reviews/hostaway')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') {
          setReviews(data.result);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const publicReviews = reviews.filter((r) => r.isPublic);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation Mock */}
      <nav className="border-b border-slate-100 py-4 px-6 flex justify-between items-center">
        <div className="text-xl font-bold tracking-tighter">FLEX LIVING</div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-black">Locations</a>
          <a href="#" className="hover:text-black">Corporate</a>
          <a href="#" className="hover:text-black">Partner</a>
        </div>
        <a href="/admin" className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded-full">Admin Login</a>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[60vh] bg-slate-200 overflow-hidden">
        {/* Placeholder for property image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80")' }}
        />

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 z-20 text-white">
          <div className="max-w-7xl mx-auto">
            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider mb-4 inline-block">
              Penthouse Collection
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Shoreditch Heights</h1>
            <div className="flex items-center gap-4 text-sm md:text-base font-medium">
              <span>London, UK</span>
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
              <span>2 Bedrooms</span>
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
              <span>4 Guests</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content Layout */}
      <main className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">

        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">About the space</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Experience the height of luxury in this stunning penthouse apartment located in the heart of Shoreditch.
              Featuring floor-to-ceiling windows with panoramic views of the London skyline, this property offers
              a unique blend of modern design and comfort.
            </p>
          </section>

          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">Guest Reviews</h2>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">4.9</span>
                <div className="flex text-emerald-500">★★★★★</div>
                <span className="text-slate-400 text-sm">({publicReviews.length} reviews)</span>
              </div>
            </div>

            <div className="grid gap-8">
              {publicReviews.length > 0 ? (
                publicReviews.map((review) => (
                  <div key={review.id} className="border-b border-slate-100 pb-8 last:border-0">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold">
                        {review.guestName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{review.guestName}</p>
                        <p className="text-xs text-slate-500">
                          {new Date(review.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <div className="mb-3">
                      {/* Simple star render for review rating */}
                      <div className="flex text-emerald-500 text-sm">
                        {'★'.repeat(Math.floor(review.rating))}
                        <span className="text-slate-300">{'★'.repeat(5 - Math.floor(review.rating))}</span>
                      </div>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-8 bg-slate-50 rounded-lg text-center text-slate-500">
                  No reviews available yet.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Booking Card Mock */}
        <div className="hidden lg:block">
          <div className="sticky top-8 border border-slate-200 p-6 rounded-xl shadow-lg">
            <div className="flex justify-between items-end mb-6">
              <div><span className="text-2xl font-bold">£250</span> <span className="text-slate-500">/ night</span></div>
              <div className="text-sm font-semibold underline">2 reviews</div>
            </div>
            <button className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 transition-colors">
              Check Availability
            </button>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">FLEX LIVING</h3>
          </div>
          {/* ... footer links */}
        </div>
      </footer>
    </div>
  );
}
