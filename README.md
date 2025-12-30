# RoamNest MVP

A multi-tenant peer-to-peer rental marketplace built with Next.js 14, TypeScript, and PostgreSQL.

## Features

- **User Authentication**: Register, login, and session management with NextAuth.js
- **Property Listings**: Create, edit, and manage property listings
- **Search & Discovery**: Search properties by location, dates, guests, and amenities
- **Booking System**: Reserve properties with date availability checking
- **Payment Integration**: Stripe integration for payment processing
- **Reviews & Ratings**: Two-way review system for hosts and guests

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **UI Components**: Radix UI primitives

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account (for payments)

### Installation

1. Clone the repository:
```bash
cd roamnest-mvp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_SECRET`: Random secret for NextAuth
- `STRIPE_SECRET_KEY`: Your Stripe secret key

4. Set up the database:
```bash
npm run db:generate
npm run db:push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   └── listings/          # Listing pages
├── components/
│   ├── ui/                # Reusable UI components
│   ├── listings/          # Listing components
│   ├── search/            # Search components
│   ├── booking/           # Booking components
│   └── layout/            # Layout components
├── lib/                   # Utility functions and configurations
├── types/                 # TypeScript types
└── validations/           # Zod validation schemas
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/[...nextauth]` - NextAuth.js handlers

### Listings
- `GET /api/listings/search` - Search listings
- `GET /api/listings/[id]` - Get listing details

### Bookings
- `POST /api/bookings` - Create booking

## Deployment

The application can be deployed to Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

## License

MIT
