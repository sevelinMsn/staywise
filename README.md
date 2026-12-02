# StayWise

AI-Based Online Hotel and Guest House Recommendation System: A Case Study

StayWise is a university Business Information Technology project. Travellers can search hotels and guest houses by location, budget, and facilities. A simple rule-based recommendation algorithm then ranks the most relevant stays.

The application is split into two folders so the frontend and backend can be developed together.

```
hotel-recommendation-system/
├── frontend/     Next.js, TypeScript, Tailwind CSS
├── backend/      Express.js, Prisma, PostgreSQL
└── README.md
```

## Features

**User**
- Browse hotels and guest houses
- Search by name or location
- Filter by price range, type, and facilities
- View listing details
- Get ranked recommendations from a matching score
- ASK AI: ask Gemini about live hotel/guest house listings from the database

**Administrator**
- Log in with a seeded admin account
- Onboard tenant organisations
- View all accommodation listings

**Tenant**
- Sign in after the admin onboards them
- List, edit, and delete only their own buildings
- Confirm or cancel booking requests

**Bookings**
- Guests can request a stay from a listing page
- The tenant or admin confirms or cancels the request
- Mailjet emails the guest (and landlord) on request, confirm, and cancel
- Confirmed dates block new bookings for that property
- No online payment is processed
- All prices are in Rwandan Francs (RWF)

## Recommendation algorithm

Each stay receives a score out of 100:

| Factor | Points | Rule |
| --- | --- | --- |
| Location | 40 | Preferred location appears in the listing location |
| Budget | 30 | Nightly price is within budget (15 points if up to 20% over) |
| Facilities | 30 | Share of selected facilities that the stay offers |

Results are sorted from highest score to lowest. This is a rule-based model, not machine learning, so it is easy to explain in a viva or report.

## Database schema

- `User` — administrator accounts
- `Facility` — WiFi, parking, pool, and similar amenities
- `Accommodation` — hotel or guest house listing, linked to many facilities

## API endpoints

Base URL: `http://localhost:4100/api`

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/auth/login` | No | Admin login. Body: `{ email, password }` |
| GET | `/auth/me` | Admin | Current admin user |
| GET | `/accommodations` | No | List/search. Query: `q`, `location`, `minPrice`, `maxPrice`, `type`, `facilities` |
| GET | `/accommodations/:id` | No | One listing |
| POST | `/accommodations` | Admin | Create listing |
| PUT | `/accommodations/:id` | Admin | Update listing |
| DELETE | `/accommodations/:id` | Admin | Delete listing |
| GET | `/facilities` | No | Facility list |
| POST | `/recommendations` | No | Ranked matches. Body: `{ location, budget, facilities, type? }` |
| POST | `/chat` | No | ASK AI. Body: `{ message }`. Uses Gemini + live DB listings |
| GET | `/accommodations/mine` | Admin/Tenant | Listings for the signed-in tenant (admin sees all) |
| GET | `/tenants` | Admin | List tenant organisations |
| POST | `/tenants` | Admin | Onboard a tenant and owner login |
| POST | `/bookings` | No | Guest booking request |
| GET | `/bookings` | Admin/Tenant | List bookings |
| PATCH | `/bookings/:id/status` | Admin/Tenant | Confirm or cancel a booking |

Example recommendation request:

```json
{
  "location": "Kigali",
  "budget": 150000,
  "facilities": ["WiFi", "Swimming Pool"],
  "type": "HOTEL"
}
```

## Installation

### Requirements

- Node.js 20 or later
- PostgreSQL
- npm

### 1. Create the database

```bash
createdb staywise
```

If your PostgreSQL user is different, update `backend/.env`.

### 2. Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` so `DATABASE_URL` matches your PostgreSQL user:

```env
DATABASE_URL="postgresql://YOUR_USERNAME@localhost:5432/staywise?schema=public"
JWT_SECRET="change-this-to-a-long-random-string"
PORT=4100
CLIENT_ORIGIN="http://localhost:3000"
MAILJET_API_KEY="your-mailjet-api-key"
MAILJET_API_SECRET="your-mailjet-api-secret"
MAILJET_FROM_EMAIL="your-validated-sender@example.com"
MAILJET_FROM_NAME="StayWise"
GEMINI_API_KEY="your-gemini-api-key"
GEMINI_MODEL="gemini-3.5-flash-lite"
```

Booking emails (guest + landlord) are sent through Mailjet when those keys are set. The From address must be validated in your Mailjet account.

ASK AI needs `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/apikey). The key stays on the backend only; Express loads accommodations from PostgreSQL and sends them to Gemini as context.

Then install, migrate, seed, and start the API:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

The API runs at [http://localhost:4100](http://localhost:4100). Port 4100 is used because 4000 is often taken by other desktop software.

### 3. Frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

The website runs at [http://localhost:3000](http://localhost:3000). If that port is already in use, Next.js will start on 3001 instead.

## Demo accounts

- Admin: `admin@staywise.com` / `admin123`
- Landlord (Kigali Hills Hospitality): `kigali@staywise.com` / `tenant123`
- Landlord (Lake Kivu Stays Ltd): `kivu@staywise.com` / `tenant123`

The seed script inserts 10 Rwanda hotels and guest houses (prices in RWF) split across those two landlords.

## Project pages

- `/` — home, hero search, featured stays
- `/explore` — listings with search and filters
- `/accommodations/[id]` — listing details
- `/recommendations` — preference form and ranked results
- `/ask-ai` — ASK AI chat over live database listings
- `/about` — project explanation
- `/login` — admin or tenant sign in
- `/admin` — all listings
- `/admin/tenants` — onboard and manage tenants
- `/tenant` — tenant buildings dashboard
- `/tenant/bookings` — tenant booking requests
- `/admin/bookings` — all booking requests
