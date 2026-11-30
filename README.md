# 🏛️ Cultural Heritage Literary Archive Portal

An open-source digital humanities repository and archival preservation portal designed for cataloging, transcribing, and examining historical manuscripts and rare folios. Built with Next.js (App Router), Supabase (PostgreSQL), and an interactive deep-zoom image engine (OpenSeadragon / IIIF).

---

## ✨ Features

- **Deep-Zoom Folio Inspection:** High-resolution manuscript viewer leveraging OpenSeadragon for micro-detail paleographic study and smooth tile-based pan/zoom.
- **Qualified Dublin Core Standards:** Standardized bibliographic metadata schema preserving provenance, physical media, period classification, and linguistic attributes.
- **Live Ingestion Pipeline:** Web-based cataloging interface allowing curators and researchers to register and persist manuscript records directly to PostgreSQL via Supabase.
- **Dynamic Archival Routing:** Next.js Server Components dynamically query database records with persistent Archival Resource Keys (`ARK`).
- **Resilient Archival Sharing:** Integrated permalink sharing with modern Web Share API integration and automatic clipboard fallback.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) (App Router, Turbopack) | Server Components, routing, and high-performance SSR |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Archive aesthetic with custom typography and neutral palette |
| **Database** | [Supabase](https://supabase.com/) (PostgreSQL) | Managed relational database and RESTful Data API |
| **Viewer** | [OpenSeadragon](https://openseadragon.github.io/) | Interactive deep-zoom inspection for IIIF/DZI imagery |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent iconography |

---

## 📋 Dublin Core Archival Schema

Archival records follow qualified Dublin Core metadata standards mapped to the PostgreSQL table `archival_items`:

| Field | Supabase Column | Type | Description |
| :--- | :--- | :--- | :--- |
| **Identifier** | `id` | `TEXT PRIMARY KEY` | Canonical folio identifier (e.g., `ms-001`, `ark:/12148/...`) |
| **Title (Primary)** | `title` | `TEXT` | Title in indigenous or original script |
| **Alternative Title** | `transliterated_title` | `TEXT` | Romanized/transliterated title |
| **Creator** | `creator` | `TEXT` | Attributed author, scribe, or artisan |
| **Coverage (Date)** | `era` | `TEXT` | Historical period or specific year (e.g., `1736 CE`) |
| **Coverage (Century)** | `century` | `TEXT` | Century classification (e.g., `18th Century`) |
| **Language** | `language` | `TEXT` | Language and paleographic script |
| **Format (Medium)** | `medium` | `TEXT` | Physical substrate (e.g., Talipot palm leaf, ink, cedar boards) |
| **Type (Genre)** | `category` | `TEXT` | Classification (e.g., Historical Chronicle, Epic Poetry) |
| **Publisher** | `holding_institution` | `TEXT` | Vault, library, or holding repository |
| **Rights** | `rights` | `TEXT` | Copyright, CC license, or Public Domain status |
| **Description** | `transcript` | `TEXT` | Diplomatic transcript or critical translation |
| **Relation (Image)** | `image` | `TEXT` | Deep-zoom image asset URL or IIIF manifest tile source |

---

## 🚀 Getting Started

### Prerequisites

- Node.js `18.x` or higher
- `npm` or `pnpm`
- A free [Supabase](https://supabase.com/) account

### 1. Clone Repository

```bash
git clone https://github.com/sharugesan13/literary-archive.git
cd literary-archive
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Supabase

1. Create a new project in your Supabase dashboard.
2. Open the **SQL Editor** and run the schema setup:

```sql
create table archival_items (
  id text primary key,
  title text not null,
  transliterated_title text,
  creator text,
  era text,
  century text,
  language text,
  category text,
  medium text,
  holding_institution text,
  rights text default 'Public Domain Mark 1.0',
  image text not null,
  transcript text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table archival_items enable row level security;

-- Allow public read access
create policy "Allow public read access"
  on archival_items for select
  using (true);

-- Allow public insert access for ingestion
create policy "Allow public insert access"
  on archival_items for insert
  with check (true);
```

### 4. Setup Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Populate the required credentials from your Supabase project settings:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_your_key_here
```

> **Note:** Do not include a trailing `/` or `/rest/v1` in `NEXT_PUBLIC_SUPABASE_URL`.

### 5. Launch Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the catalog. Visit [http://localhost:3000/ingest](http://localhost:3000/ingest) to catalog new manuscripts.

---

## 📁 Project Architecture

```text
literary-archive/
├── app/
│   ├── archive/
│   │   └── [id]/
│   │       ├── page.tsx          # Dynamic record fetcher (Server Component)
│   │       ├── Viewer.tsx        # OpenSeadragon deep-zoom interface
│   │       └── ShareButton.tsx   # Clipboard & Web Share API handler
│   ├── ingest/
│   │   └── page.tsx              # Archival metadata entry portal
│   ├── layout.tsx                # Root layout & archival typography
│   └── page.tsx                  # Catalog gallery & Dublin Core filters
├── lib/
│   └── supabase.ts               # Supabase JS client configuration
├── public/                       # Static assets and icons
├── .env.example                  # Environment variable blueprint
└── README.md
```

---

## 📜 License

This project is open-source under the [MIT License](LICENSE).

## Supabase Schema & RLS Setup
- **Table:** `public.archival_items` (Qualified Dublin Core metadata + `dzi_url` / `image` IIIF tile endpoints)
- **Security:** Row-Level Security enabled with `SELECT` and `INSERT` policies granted to `anon` and `authenticated` roles.
