# Flex Living Reviews Dashboard

A modern, responsive dashboard for managing property reviews, built with Next.js, Tailwind CSS, and TypeScript.

## 🚀 Features

### Manager Dashboard (`/admin`)
- **Review Management**: View all guest reviews from Hostaway (mocked).
- **Filtering**: Filter reviews by star rating (5 stars, 4+ stars, etc.).
- **Selection**: Toggle "Show on Website" to curate which reviews appear publicly.
- **Analytics**: View average ratings and public visibility stats.

### Public Property Page (`/`)
- **Immersive Design**: Replicates Flex Living's premium aesthetic.
- **Curated Reviews**: Displays only the reviews selected by the manager.
- **Responsive**: Fully optimized for mobile and desktop.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: TypeScript
- **State/API**: Next.js API Routes (`/app/api`)

## 📦 Installation & Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) for the Public Page.
    Open [http://localhost:3000/admin](http://localhost:3000/admin) for the Dashboard.

3.  **Build for Production**
    ```bash
    npm run build
    npm start
    ```

## 🔌 API Documentation

### `GET /api/reviews/hostaway`
Fetches and normalizes reviews.
- **Response**: JSON object with `result` array of `NormalizedReview`.
- **Note**: Simulates Hostaway API delay and normalizes 10-point category ratings to 5-point scale.

### `POST /api/reviews/select`
Updates review visibility.
- **Body**: `{ id: string, isPublic: boolean }`
- **Behavior**: Updates in-memory store (volatile persistence for assessment).

## 🔍 Google Reviews Integration (Findings)

As part of the exploration requirement:
- **Feasibility**: Direct integration via **Google Places API** is possible but limited.
- **Key Findings**:
  1.  **Places API**: Can fetch up to 5 "most relevant" reviews. Does not allow fetching *all* reviews. Good for public display widgets.
  2.  **Business Profile API**: Required for full management (replying, fetching all reviews). Requires OAuth and higher verification complexity.
- **Recommendation**: For this specific "Manager Dashboard", a direct integration using the Business Profile API would be necessary to truly "Manage" reviews, whereas the Places API is sufficient for the "Public Display" portion if only a highlight reel is needed.
- **Implementation Status**: Not implemented in code (Mock Hostaway used), but the architecture allows adding a `src/lib/google-reviews.ts` service similar to `hostaway.ts` to normalize external data into the shared `NormalizedReview` format.

## 📝 Design Decisions

- **Unified Project**: Next.js chosen to host both Frontend and Backend API in one repo, simplifying deployment and sharing state logic.
- **In-Memory Store**: Used for "Selected" state simplicity. In production, this would be a Postgres/SQL database or a persistent JSON store.
- **Optimistic UI**: The dashboard updates immediately when toggling reviews for a snappy feel.
