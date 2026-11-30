-- Qualified Dublin Core Archival Schema & Row-Level Security
CREATE TABLE IF NOT EXISTS public.archival_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  transliterated_title TEXT,
  creator TEXT NOT NULL,
  century TEXT NOT NULL,
  era TEXT,
  language TEXT NOT NULL,
  category TEXT,
  form TEXT,
  medium TEXT,
  holding_institution TEXT,
  ark_identifier TEXT UNIQUE,
  rights TEXT DEFAULT 'Public Domain / CC BY-NC 4.0',
  transcript TEXT,
  dzi_url TEXT,
  image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.archival_items TO anon, authenticated;

ALTER TABLE public.archival_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access" ON public.archival_items;
CREATE POLICY "Allow public read access"
ON public.archival_items FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Allow public archival ingestion" ON public.archival_items;
CREATE POLICY "Allow public archival ingestion"
ON public.archival_items FOR INSERT TO anon, authenticated WITH CHECK (true);
