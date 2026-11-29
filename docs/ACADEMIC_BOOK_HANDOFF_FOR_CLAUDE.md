# StayWise — Academic Project Book Handoff for Claude

**Purpose of this file:** Give Claude (or any academic writer) everything needed to produce a Mount Kenya University–compliant undergraduate project paper / graduation book for the StayWise system.  
**Rule:** Do **not** invent research findings, survey statistics, citations, experiments, client interviews, budgets, schedules, or personal details. Anything marked `⚠️ MISSING — ASK STUDENT` must be obtained from the student before writing that section.

---

## 0. How to use this handoff

1. Fill Section 1 (student identity) first.
2. Follow **Mount Kenya University BBIT/BSc IT Undergraduate Project Paper Guidelines (August 2012)** for structure, length, and formatting (summarised in Section 2). The student also asked for a “premium book” look; keep MKU rules as the academic spine, then polish presentation.
3. Use only facts from Sections 3–12 for the system, algorithm, design, and implementation.
4. For Literature Review references: use Harvard style and only cite sources the student supplies, or ask the student for their approved reading list. Do not fabricate journal articles.
5. Write the project paper mainly in **past tense** (MKU requirement).
6. Deliverable: a complete Word/PDF-ready manuscript with front matter, chapters, references, and appendices.

---

## 1. Student / university identity

| Field | Value |
| --- | --- |
| Full name | ⚠️ MISSING — ASK STUDENT |
| Registration / ID number | ⚠️ MISSING — ASK STUDENT |
| Degree programme | Bachelor of Business Information Technology **or** BSc Information Technology — ⚠️ CONFIRM WHICH |
| School | School of Pure and Applied Sciences (per MKU sample title page) |
| Department | Department of Information Technology |
| University | Mount Kenya University |
| Academic year / graduation year | ⚠️ MISSING — ASK STUDENT |
| Supervisor name & title | ⚠️ MISSING — ASK STUDENT |
| Case-study organisation / client (if any) | ⚠️ MISSING — ASK STUDENT (system was built as a general academic case study branded StayWise; not tied to a real hotel chain in the codebase) |
| Dedication wording | ⚠️ MISSING — ASK STUDENT (optional, ≤1 paragraph) |
| Acknowledgements people to thank | ⚠️ MISSING — ASK STUDENT |
| Real budget / Gantt dates / risks experienced | ⚠️ MISSING — ASK STUDENT (only use what student confirms) |
| Any surveys, questionnaires, interview notes, defense slides | ⚠️ MISSING — ASK STUDENT (none exist in the repository) |

### Suggested title (matches implemented system)

**AI-Based Online Hotel and Guest House Recommendation System: A Case Study**

**System brand name:** StayWise

---

## 2. Mount Kenya University formatting rules (from official guidelines PDF)

### Length and tense
- Main document: **minimum 35 / maximum 50 pages**
- Appendix: **minimum 10 / maximum 20 pages**, including **at least 4 pages of important code**
- Overall guideline mentions ~**15,000 words** for the project paper process
- Written in **past tense**

### Front matter (preliminary pages)
1. Title page (Appendix A format)
2. Declaration (Appendix B — student + supervisor signatures)
3. Dedication (optional)
4. Acknowledgements (optional)
5. Abstract *(guidelines list abstracts among preliminaries; student should confirm abstract length with supervisor)*
6. Table of Contents (auto-generated)
7. List of Tables
8. List of Figures / Illustrations
9. List of Abbreviations (if used)

### Chapter structure required by MKU (use THIS, not a shorter custom outline)

| Chapter | Title | Length guide |
| --- | --- | --- |
| 1 | Introduction | 2–3 pages |
| 2 | Literature Review | 3–5 pages |
| 3 | Methodology | 4–5 pages |
| 4 | System Analysis and Requirement Modeling | 8–10 pages |
| 5 | System Design | 7–10 pages |
| 6 | System Implementation | 3–4 pages |
| 7 | Limitations, Conclusions and Recommendations | 1–2 pages |
| — | References (Harvard) | 1–2 pages |
| — | Appendix | 10–20 pages |

**Note for Claude:** The student’s informal outline merged analysis/design/implementation and results into fewer chapters. Prefer the **official MKU 7-chapter structure** above. Map “results/discussion” into Chapter 6 (testing outcomes) and Chapter 7 (findings summarised), without inventing evaluation metrics.

### Physical / typography rules
- A4, white, ≥80 gsm
- Font: **Times New Roman only** (Arial also mentioned as acceptable in one place; stick to Times New Roman for consistency)
- Body 12 pt; tables/figures 10 pt; chapter headings 14 pt bold UPPERCASE centered
- Sub-headings 12 pt, title case, left aligned
- Line spacing **1.5** (single for abstract, tables, long quotes, bibliography, appendices)
- Full justification
- Margins: **left 4 cm**; top/right/bottom **2.5 cm**
- Print one side of page
- Harvard referencing
- Submit 3 bound copies + softcopy of system after approval

### Evaluation weights (context only)
Proposal 20 · Presentation 20 · System demo 20 · Project paper 40 · Total 100

### Title page template (MKU Appendix A)
```
MOUNT KENYA UNIVERSITY
SCHOOL OF PURE AND APPLIED SCIENCES
DEPARTMENT OF INFORMATION TECHNOLOGY

PROJECT TITLE:
AI-BASED ONLINE HOTEL AND GUEST HOUSE RECOMMENDATION SYSTEM: A CASE STUDY

BY: [Student Full Name]
Reg. No: [Registration Number]

This project is submitted in partial fulfilment of requirement for the Mount Kenya
University award of BACHELOR OF BUSINESS INFORMATION TECHNOLOGY
[or BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY]
```

### Declaration template (MKU Appendix B)
Student originality declaration + supervisor certification (signatures/dates left blank for printing).

---

## 3. Project summary (factual)

StayWise is a web-based hotel and guest house recommendation and booking-request system developed as a final-year BIT academic project. Travellers browse and filter accommodations, then receive ranked recommendations from a **rule-based scoring algorithm** (not machine learning). Property organisations (tenants) manage their own listings after being onboarded by an administrator. Guests can submit booking requests; tenants/admins confirm or cancel them. **No online payment** is processed. All prices are displayed in **Rwandan Francs (RWF)**.

### Academic framing used in the app
Three pillars stated on the About page:
1. **Information management** — PostgreSQL storage of listings, facilities, tenants, bookings
2. **Web application** — Next.js frontend + Express REST API
3. **Basic AI concept** — preference matching score (location, budget, facilities)

---

## 4. Problem context that CAN be used (without invented statistics)

Use qualitative problem framing only unless the student provides data:

- Travellers often struggle to compare hotels/guest houses by location, budget, and amenities in one place.
- Manual browsing of many listings is time-consuming and may not match preferences well.
- Small hospitality providers need a simple way to list properties and manage booking requests without a heavy enterprise PMS.
- Academic need: demonstrate integration of databases, web development, authentication, and a transparent recommendation technique suitable for viva explanation.

**Do not invent:** survey percentages, tourism board statistics, Kenya/Rwanda hotel occupancy figures, or “X% of travellers…” unless student supplies a source.

### Objectives (draft — refine with student; keep SMART)

Suggested general objective:
- To develop an online hotel and guest house recommendation system that ranks accommodations according to user preferences for location, budget, and facilities.

Suggested specific objectives (edit with supervisor):
1. To investigate existing online accommodation search and recommendation approaches relevant to this case study.
2. To analyse user and administrator requirements for searching, recommending, listing, and booking stays.
3. To design a multi-tenant web system with a rule-based recommendation engine and booking-request workflow.
4. To implement and test a working prototype using Next.js, Express, Prisma, and PostgreSQL.

### Research / project questions (draft — confirm with student)
1. How can location, budget, and facilities be combined into a transparent recommendation score?
2. How can tenant organisations manage only their own listings while an admin oversees the platform?
3. How can booking requests be handled without online payment while preventing confirmed date overlaps?

### Scope (from implemented system)
**In scope**
- Public browse/search/filter of hotels and guest houses
- Rule-based recommendations with score breakdown
- Admin tenant onboarding
- Tenant CRUD for own accommodations
- Guest booking requests; confirm/cancel by admin/tenant
- JWT auth for admin/tenant
- RWF pricing display
- Seed demo data

**Out of scope (do not claim they exist)**
- Online payments / payment gateways
- Machine learning / collaborative filtering / neural models
- Guest user registration accounts
- Image file uploads (only external image URLs)
- User-generated reviews (ratings are static fields on listings)
- Email/SMS notifications
- Mobile native apps
- Live multi-currency conversion

---

## 5. Technology stack (exact versions from package.json)

### Backend (`backend/`)
- Express `^5.3.0`
- TypeScript `^5.9.3`
- Prisma / `@prisma/client` `^7.10.1` with `@prisma/adapter-pg`
- PostgreSQL via `pg`
- bcrypt `^6.0.0`
- jsonwebtoken `^9.0.3`
- cors, dotenv
- Dev: tsx, node `--watch`
- Default API port: **4100**
- Database name (local setup): `staywise`

### Frontend (`frontend/`)
- Next.js `16.4.6` (App Router)
- React / React DOM `19.3.0`
- Tailwind CSS `4.3.3`
- lucide-react icons
- TypeScript

### Auth
- Passwords hashed with bcrypt (cost factor 10)
- JWT signed with `JWT_SECRET`, expires in **7 days**
- Payload: `{ id, email, role, tenantId }`
- Client stores `staywise_token` and `staywise_user` in `localStorage`

---

## 6. System actors and capabilities

| Actor | Authentication | Capabilities |
| --- | --- | --- |
| Guest (public traveller) | None | Browse, search, filter, view details, get recommendations, submit booking request |
| Administrator | JWT `ADMIN` | Login; onboard/edit/delete tenants; view all listings; manage any listing; view all bookings; confirm/cancel bookings |
| Tenant (property organisation owner) | JWT `TENANT` + `tenantId` | Login; CRUD own buildings only; view/manage bookings for own buildings |

There is **no** guest `User` account model — guests are anonymous.

---

## 7. Multi-tenancy model

- `Tenant` = organisation (e.g., Nile Stays Ltd)
- `User` with role `TENANT` belongs to one tenant via `tenantId`
- Every `Accommodation` has required `tenantId`
- Admin creates listings for a chosen tenant; tenant creates listings for self only
- Deleting a tenant cascades to users and accommodations (schema `onDelete: Cascade`)

---

## 8. Database models (Prisma schema facts)

**Enums**
- `Role`: `ADMIN`, `TENANT`
- `AccommodationType`: `HOTEL`, `GUEST_HOUSE`
- `BookingStatus`: `PENDING`, `CONFIRMED`, `CANCELLED`

**Models**
- `User`: id, name, email (unique), password, role, optional tenantId, createdAt
- `Tenant`: id, name, contactEmail, phone?, location?, createdAt; has users[], accommodations[]
- `Facility`: id, name (unique); many-to-many with Accommodation
- `Accommodation`: id, name, description, location, pricePerNight (Decimal), type, imageUrl, rating (Float default 4.0), tenantId, facilities[], bookings[]
- `Booking`: guestName, guestEmail, guestPhone, checkIn, checkOut, guests, notes?, status (default PENDING), nights, totalPrice, accommodationId

### ER relationships (for diagrams)
```
Tenant 1──* User
Tenant 1──* Accommodation
Facility *──* Accommodation
Accommodation 1──* Booking
```

---

## 9. Recommendation algorithm (exact rules — cite in Ch5/Ch6)

File: `backend/src/utils/recommend.ts`  
Total score max **100**, sorted descending.

### Location — max 40
- Empty preferred location → 20
- Preferred text found in listing location (case-insensitive) → 40
- Else if preferred contains the listing’s city (first segment before comma, length > 2) → 40
- Else → 0

### Budget — max 30
- Missing or budget ≤ 0 → 15
- price ≤ budget → 30
- price ≤ budget × 1.2 → 15
- Else → 0

### Facilities — max 30
- No preferred facilities → 15
- Else → (matched / preferred.length) × 30 (case-insensitive)

API `POST /api/recommendations` requires non-empty `location` and `budget > 0`. Optional `type` filter (`HOTEL` | `GUEST_HOUSE`). Returns `matchScore` and `scoreBreakdown`.

**Important academic honesty:** Describe this as a **rule-based / knowledge-based recommendation technique**, not machine learning. The project title says “AI-Based”; explain AI here as intelligent preference matching / decision support, not trained models.

### Worked example (for the book)
Preferences: location `Kampala`, budget `150000` RWF, facilities `["WiFi","Swimming Pool"]`, type `HOTEL`.  
For a Kampala hotel at RWF 120,000 with WiFi + Pool:
- Location 40 + Budget 30 + Facilities 30 = **100** (if both facilities present)

Use seed listings for additional transparent examples; do not invent accuracy percentages.

---

## 10. Booking business rules

1. Guest submits booking on listing detail page → status `PENDING`.
2. `nights` = day difference; `totalPrice` = `pricePerNight × nights`.
3. Only **CONFIRMED** bookings block overlapping dates (HTTP 409).
4. `PENDING` bookings do **not** block new requests.
5. Confirming a booking re-checks that no other CONFIRMED booking overlaps.
6. Tenant may only manage bookings for their own `tenantId`; admin manages all.
7. No payment gateway.

---

## 11. API endpoints

Base URL: `http://localhost:4100/api`

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/health` | No | Health check |
| POST | `/auth/login` | No | Login |
| GET | `/auth/me` | Auth | Current user |
| GET | `/accommodations` | No | Search/filter |
| GET | `/accommodations/mine` | Manager | Own/all listings |
| GET | `/accommodations/:id` | No | Detail |
| POST | `/accommodations` | Manager | Create |
| PUT | `/accommodations/:id` | Manager | Update |
| DELETE | `/accommodations/:id` | Manager | Delete |
| GET | `/facilities` | No | Facility list |
| POST | `/recommendations` | No | Ranked matches |
| GET/POST/PUT/DELETE | `/tenants...` | Admin | Tenant management |
| POST | `/bookings` | No | Guest request |
| GET | `/bookings` | Manager | List bookings |
| PATCH | `/bookings/:id/status` | Manager | Update status |

Search query params for accommodations: `q`/`search`, `location`, `minPrice`, `maxPrice`, `type`, `facilities`.

---

## 12. Frontend routes

| Route | Purpose |
| --- | --- |
| `/` | Home, hero search, featured/popular stays |
| `/explore` | Listings + filters |
| `/accommodations/[id]` | Details + booking form |
| `/recommendations` | Preference form + ranked results with scores |
| `/about` | Academic description |
| `/login` | Admin/tenant login |
| `/admin` | All listings |
| `/admin/tenants` | Onboard tenants |
| `/admin/bookings` | All bookings |
| `/admin/accommodations/new` & `.../edit` | Listing CRUD |
| `/tenant` | Tenant buildings |
| `/tenant/bookings` | Tenant bookings |
| `/tenant/accommodations/new` & `.../edit` | Own listing CRUD |

### UI / design facts
- Brand: StayWise
- Fonts in app: Plus Jakarta Sans + Playfair Display *(for printed book, still use Times New Roman for body text per MKU)*
- Colours: primary `#2563eb`, primary-dark `#1d4ed8`, secondary `#0d9488`, accent `#f59e0b`, navy `#172554`, page `#f8fafc`, muted `#64748b`, line `#e2e8f0`
- Currency formatter: `RWF 120,000` style via `frontend/lib/money.ts`
- Design inspiration screenshots (not the final product itself) live under Cursor assets folder from original brief:
  - Stay Savvy-style home
  - filllo-style listings
  - Roomindo-style admin
  - Serenity-style details

For appendices / figures, prefer **screenshots of the running StayWise app**, not the inspiration mockups, unless clearly labelled as “design inspiration”.

---

## 13. Seed / demo data (for testing chapter)

Passwords are demo-only; do not present them as production credentials in the academic narrative without noting they are for prototype demonstration.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@staywise.com | admin123 |
| Tenant Nile Stays | nile@staywise.com | tenant123 |
| Tenant Coast & City | coast@staywise.com | tenant123 |

**Tenants**
- Nile Stays Ltd — Kampala, Uganda
- Coast & City Hospitality — Nairobi, Kenya

**12 facilities:** WiFi, Swimming Pool, Parking, Restaurant, Air Conditioning, Gym, Spa, Breakfast, Conference Room, Beach Access, Garden, Kitchen

**10 seed accommodations (RWF / night)**

| Name | Location | Type | Price (RWF) | Tenant |
| --- | --- | --- | --- | --- |
| The Royal Manor | Kampala, Uganda | HOTEL | 120,000 | Nile |
| Lakeview Guest House | Entebbe, Uganda | GUEST_HOUSE | 45,000 | Nile |
| Source of the Nile Hotel | Jinja, Uganda | HOTEL | 85,000 | Nile |
| Oakwood Retreat | Fort Portal, Uganda | GUEST_HOUSE | 60,000 | Nile |
| Seaside Haven Hotel | Mombasa, Kenya | HOTEL | 150,000 | Coast |
| Hilltop Lodge | Kigali, Rwanda | GUEST_HOUSE | 55,000 | Coast |
| Azure Haven Resort | Zanzibar, Tanzania | HOTEL | 220,000 | Coast |
| City Lights Inn | Nairobi, Kenya | HOTEL | 95,000 | Coast |
| Garden Cottage | Mbarara, Uganda | GUEST_HOUSE | 40,000 | Nile |
| Serenity Suites | Kampala, Uganda | HOTEL | 180,000 | Nile |

Assignment rule in seed: listings whose location contains Mombasa, Kigali, Zanzibar, or Nairobi → Coast; otherwise → Nile.

---

## 14. Suggested chapter content map (facts only)

### Chapter 1 — Introduction
- Introduce online accommodation discovery problem
- Background of StayWise case study
- Problem statements (qualitative)
- Objectives, scope/limitations, justification
- Project risks & mitigation — ⚠️ ASK STUDENT for real risks experienced
- Budget & resources — ⚠️ ASK STUDENT (list tools that are known: Node, PostgreSQL, Next.js, Express, laptop; do not invent costs)
- Schedule / Gantt — ⚠️ ASK STUDENT; place detailed Gantt in appendix

### Chapter 2 — Literature Review
- Online hotel booking / recommendation systems (Booking.com, Airbnb concepts — high level)
- Recommender system types: content-based, collaborative, hybrid, **rule-based / knowledge-based**
- Web architectures (SPA/SSR, REST APIs)
- Multi-tenant SaaS concepts for hospitality
- Authentication (JWT) overview
- Gap: need for a simple academic prototype that is explainable
- **⚠️ ASK STUDENT for bibliography sources they actually read; do not invent references**

### Chapter 3 — Methodology
Suggested honest methodology (confirm with student):
- Development approach: iterative / prototyping (Agile-inspired) or waterfall hybrid — ⚠️ ASK which they want to claim
- Fact gathering: document review of project brief, analysis of similar UIs, supervisor guidance — ⚠️ ASK if interviews/surveys were done
- Analysis tools: use-case diagrams, DFDs, ERDs, activity diagrams (to be drawn from this handoff)
- Implementation tools: VS Code/Cursor, Node.js, PostgreSQL, Prisma, Next.js, Express, Postman/browser testing
- Testing: functional / unit-of-feature testing via demo scenarios (Section 15)

### Chapter 4 — System Analysis and Requirement Modeling
Include diagrams Claude should create from this handoff:
- Context diagram / system overview
- Use-case diagram (Guest, Admin, Tenant)
- Current vs proposed process (manual search vs StayWise recommendation + booking request)
- Functional requirements table
- Non-functional requirements (security via JWT/bcrypt, usability, explainable scores)
- Data flow for recommendation and booking

### Chapter 5 — System Design
- Architecture: Browser → Next.js → Express API → Prisma → PostgreSQL
- Sequence diagrams: login; get recommendations; create booking; confirm booking
- Database conceptual/logical/physical design (from schema)
- UI wireframe description of key screens
- Recommendation scoring design table (40/30/30)
- Security design

### Chapter 6 — System Implementation
- Environment setup summary (from README)
- Key modules implemented
- Test plan & sample test cases with **expected vs actual** based on seed data behaviour (not invented survey results)
- Change-over proposal (parallel / pilot) — conceptual only
- Screenshots placeholders: Home, Explore, Recommendations with scores, Booking form, Admin tenants, Tenant dashboard, Bookings list

### Chapter 7 — Limitations, Conclusions, Recommendations
Known limitations from codebase (safe to state):
- No payment processing
- Rule-based scoring only (no learning from user history)
- No guest accounts
- No native image upload
- Demo seed data, not a live hotel inventory feed
- Local deployment prototype

Conclusions: system met objectives of searchable listings, transparent scoring, multi-tenant management, booking requests.  
Recommendations for future work: payments, ML/personalisation, notifications, mobile app, live inventory integrations — clearly labelled as future work.

---

## 15. Sample functional test scenarios (for Ch6 — no fake metrics)

| ID | Scenario | Steps | Expected |
| --- | --- | --- | --- |
| T1 | Public listing | Open `/explore` | Seed listings appear with RWF prices |
| T2 | Recommendation | Prefer Kampala, budget 150000, WiFi | Kampala listings score higher; breakdown shown |
| T3 | Booking request | Submit valid dates on a listing | Booking created PENDING |
| T4 | Overlap block | Confirm booking A; request overlapping dates | Second create rejected if conflict with CONFIRMED |
| T5 | Tenant isolation | Login as nile@… | Only Nile listings editable |
| T6 | Admin onboard | Admin creates tenant | Tenant user can log in |

Do not invent SUS scores, precision/recall, or user satisfaction percentages unless student provides study data.

---

## 16. Code excerpts for Appendix (≤4 pages of “important code”)

Prioritise including:
1. Full `backend/src/utils/recommend.ts` (scoring engine) — already short
2. Booking overlap check from `backend/src/routes/bookings.ts`
3. Prisma schema models (`User`, `Tenant`, `Accommodation`, `Booking`)
4. Optional: JWT middleware snippet from `backend/src/middleware/auth.ts`

Also append:
- User manual (how to run: `createdb staywise`, backend/frontend install, seed, demo logins)
- Sample API JSON for recommendations
- ERD, use-case, architecture diagrams
- Screenshots of running system
- Gantt / budget tables once student provides them

### Recommendation code (include in appendix)

```typescript
// backend/src/utils/recommend.ts — rule-based score (max 100)
export function scoreAccommodation(accommodation, preferences) {
  const locationScore = scoreLocation(accommodation.location, preferences.location);
  const budgetScore = scoreBudget(Number(accommodation.pricePerNight), preferences.budget);
  const facilityScore = scoreFacilities(
    accommodation.facilities.map((f) => f.name),
    preferences.facilities
  );
  return {
    ...formatAccommodation(accommodation),
    matchScore: Math.round(locationScore + budgetScore + facilityScore),
    scoreBreakdown: {
      location: locationScore,
      budget: budgetScore,
      facilities: Math.round(facilityScore),
    },
  };
}
```

(Include the full helper functions from the real file when typesetting.)

---

## 17. Installation summary (for user manual appendix)

```bash
# Database
createdb staywise

# Backend
cd backend
cp .env.example .env   # set DATABASE_URL, JWT_SECRET, PORT=4100
npm install
npx prisma generate
npx prisma migrate deploy   # or migrate as used in project
npx prisma db seed
npm run dev                 # http://localhost:4100

# Frontend
cd frontend
cp .env.example .env.local  # API URL pointing to backend
npm install
npm run dev                 # http://localhost:3000 or 3001
```

---

## 18. Repository map

```
hotel-recommendation-system/
├── README.md
├── docs/
│   └── ACADEMIC_BOOK_HANDOFF_FOR_CLAUDE.md   ← this file
├── frontend/     Next.js App Router UI
└── backend/
    ├── prisma/schema.prisma
    ├── prisma/seed.ts
    └── src/
        ├── index.ts
        ├── middleware/auth.ts
        ├── routes/
        └── utils/recommend.ts
```

---

## 19. Instruction prompt to paste into Claude (after filling Section 1)

```
You are an academic editor producing a Mount Kenya University BBIT/BSc IT undergraduate
project paper. Follow the August 2012 Project Paper Guidelines exactly for structure,
lengths, Times New Roman formatting notes, Harvard referencing, and past tense.

Use ONLY the facts in the attached handoff file:
docs/ACADEMIC_BOOK_HANDOFF_FOR_CLAUDE.md

Do NOT invent statistics, survey results, references, interviews, budgets, or findings.
Where the handoff marks MISSING, leave a clearly labelled placeholder like
[STUDENT TO PROVIDE: ...] instead of inventing content.

Produce a complete manuscript with:
- Premium front cover content (title, name, university, department, year)
- Title page, declaration, dedication, acknowledgements, abstract, TOC, lists
- Chapters 1–7 as per MKU guidelines
- References (Harvard) only from sources I supply
- Appendices (user manual, ERD/use-case descriptions, important code, screenshots captions)

Make the writing professional, coherent, and viva-ready, while remaining honest that the
recommendation engine is rule-based rather than machine learning.
```

---

## 20. Checklist of questions for the student before Claude finalises the book

Answer these and paste replies under Section 1 / here:

1. Full legal name as it should appear on the cover?
2. Registration number?
3. Exact degree title (BBIT or BSc IT)?
4. Academic year and graduation year?
5. Supervisor’s full name and title?
6. Dedication text (or skip)?
7. Who to thank in acknowledgements?
8. Did you use a real case-study hotel/organisation, or is StayWise a general prototype?
9. Did you run any questionnaire/interview? If yes, attach results.
10. Your approved literature sources / reading list for Chapter 2?
11. Preferred methodology label (waterfall, agile, prototyping)?
12. Actual project budget figures and Gantt dates?
13. Risks you personally faced during development?
14. Any defense panel feedback that must appear in limitations/recommendations?
15. Preferred abstract word count from supervisor?

---

*End of handoff. Generated from the StayWise codebase and the Mount Kenya University BBICT Undergraduate Project Paper Guidelines (August 2012). No fabricated research findings included.*
