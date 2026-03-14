# Velura & Bellnberry - Luxury Beauty Platform

A complete e-commerce and studio booking platform for luxury beauty services and premium products.

## Features

### 🛍️ E-Commerce System
- Product catalog with search, filtering, and sorting
- Shopping cart with persistent storage
- Detailed product pages with image gallery
- Secure checkout process with Korapay payment integration
- Order management and history

### 💅 Studio Booking System
- Calendar-based booking interface
- Service selection with pricing
- Appointment scheduling and confirmation
- Booking history and management
- Admin control over bookings

### 👤 User Management
- Secure authentication with Supabase
- User profiles and account management
- Role-based access (customer, admin)
- Order and booking history tracking

### 📊 Admin Dashboard
- Comprehensive dashboard with key metrics
- Product management (add, edit, delete)
- Order management and status updates
- Booking management and confirmations
- Customer analytics

### 💳 Payment Processing
- Korapay integration for Nigerian market
- Secure payment verification
- Order status tracking
- Payment webhook handling

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **UI**: shadcn/ui, Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payment**: Korapay
- **State Management**: React Context API
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Supabase account
- Korapay merchant account (for payments)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd velura-bellnberry
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Korapay
KORAPAY_SECRET_KEY=your_korapay_secret_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. Run the database migration:
   - Go to your Supabase SQL editor
   - Copy the contents of `scripts/01-create-schema.sql`
   - Execute the SQL to create all tables and policies

6. Start the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
├── app/
│   ├── page.tsx                 # Home page
│   ├── shop/                    # E-commerce
│   ├── studio/                  # Booking system
│   ├── cart/                    # Shopping cart
│   ├── checkout/                # Checkout flow
│   ├── orders/                  # User orders
│   ├── admin/                   # Admin dashboard
│   ├── auth/                    # Authentication
│   ├── api/                     # API routes
│   └── layout.tsx               # Root layout
├── components/
│   ├── header.tsx               # Navigation header
│   ├── footer.tsx               # Footer
│   ├── product-card.tsx         # Product card
│   ├── admin-sidebar.tsx        # Admin navigation
│   └── ui/                      # shadcn/ui components
├── lib/
│   ├── supabase.ts              # Supabase client
│   ├── auth-context.tsx         # Auth provider
│   └── cart-context.tsx         # Cart provider
└── scripts/
    └── 01-create-schema.sql     # Database schema
```

## Key Routes

### Public Routes
- `/` - Home page
- `/shop` - Product listing
- `/shop/[id]` - Product detail
- `/studio` - Studio booking
- `/about` - About page
- `/contact` - Contact page
- `/auth/login` - Login
- `/auth/signup` - Sign up
- `/cart` - Shopping cart
- `/checkout` - Checkout

### Protected Routes
- `/orders` - User orders and bookings (auth required)
- `/account` - User profile (auth required)

### Admin Routes
- `/admin` - Dashboard (admin only)
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/bookings` - Booking management
- `/admin/customers` - Customer management

## Database Schema

### Tables
- `users` - User accounts with roles
- `products` - Product inventory
- `orders` - Customer orders
- `order_items` - Order line items
- `bookings` - Studio appointments
- `reviews` - Product reviews
- `wishlist_items` - User wishlists

## API Endpoints

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders (protected)

### Payments (Korapay)
- `POST /api/korapay/initialize` - Initialize payment
- `POST /api/korapay/webhook` - Payment webhook
- `GET /api/korapay/verify` - Verify payment status

## Authentication

The platform uses Supabase Auth with:
- Email/password authentication
- Session management
- JWT tokens
- Row-level security (RLS) on database tables

Admin access is controlled by the `role` field in the `users` table. Only users with `role = 'admin'` can access the admin dashboard.

## Payment Integration

### Korapay Setup

1. Sign up at [Korapay](https://korapay.com)
2. Get your API credentials
3. Add `KORAPAY_SECRET_KEY` to environment variables
4. Set up webhook in Korapay dashboard pointing to `/api/korapay/webhook`

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel settings
4. Deploy

```bash
vercel --prod
```

### Environment Variables for Production

Make sure to set all required environment variables in your Vercel project:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `KORAPAY_SECRET_KEY`
- `NEXT_PUBLIC_APP_URL` (your production URL)

## Development

### Local Testing

```bash
# Development server
pnpm dev

# Build for production
pnpm build

# Run production build
pnpm start

# Lint code
pnpm lint
```

### Database Testing

Use Supabase Studio to:
- View and manage data
- Test RLS policies
- Monitor real-time events
- Check logs

## Future Enhancements

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Referral program
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Advanced analytics
- [ ] Inventory management
- [ ] Multi-currency support
- [ ] Social login
- [ ] Video tutorials

## Support

For issues and questions:
1. Check documentation
2. Review existing issues
3. Contact support at info@velura.com

## License

This project is proprietary and confidential.

## Version

1.0.0 - Initial Release
