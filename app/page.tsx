"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  BookOpen,
  Search,
  ShieldCheck,
  MapPin,
  SlidersHorizontal,
  RotateCcw,
  Loader2,
} from "lucide-react";

export default function Home() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");
  const [selectedGenre, setSelectedGenre] = useState<string>("All");

  // Fetch live archival records from Supabase
  useEffect(() => {
    async function loadArchivalItems() {
      setLoading(true);
      const { data, error } = await supabase
        .from("archival_items")
        .select("*")
        .order("created_at", { ascending: false });

      if (data && !error) {
        const formatted = data.map((d: any) => ({
          ...d,
          transliteratedTitle: d.transliterated_title,
          holdingInstitution: d.holding_institution,
        }));
        setItems(formatted);
      }
      setLoading(false);
    }

    loadArchivalItems();
  }, []);

  const languages = [
    "All",
    ...Array.from(new Set(items.map((i) => i.language).filter(Boolean))),
  ];
  const genres = [
    "All",
    ...Array.from(new Set(items.map((i) => i.category).filter(Boolean))),
  ];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        (item.title &&
          item.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.transliteratedTitle &&
          item.transliteratedTitle
            .toLowerCase()
            .includes(searchQuery.toLowerCase())) ||
        (item.transcript &&
          item.transcript.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.creator &&
          item.creator.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLanguage =
        selectedLanguage === "All" || item.language === selectedLanguage;

      const matchesGenre =
        selectedGenre === "All" || item.category === selectedGenre;

      return matchesSearch && matchesLanguage && matchesGenre;
    });
  }, [items, searchQuery, selectedLanguage, selectedGenre]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedLanguage("All");
    setSelectedGenre("All");
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#2C2825] font-sans antialiased">
      {/* Top Header */}
      <header className="border-b border-[#E8E2D8] bg-white/80 backdrop-blur-md sticky top-0 z-20 px-6 sm:px-10 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F4EFEA] rounded-lg">
            <BookOpen className="w-5 h-5 text-[#8B4513]" />
          </div>
          <div>
            <span className="font-serif text-lg tracking-wide font-semibold text-[#3D2E24] block leading-tight">
              Heritage & Literary Archive Portal
            </span>
            <span className="text-[11px] text-[#8C827A] tracking-wider uppercase font-mono">
              Digital Humanities • Dublin Core Catalog
            </span>
          </div>
        </div>

        {/* Global Keyword Search + Ingest Button */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#8C827A] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search titles, verses, scripts, creators..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#F6F3EE] border border-[#E0D9CE] rounded-full focus:outline-none focus:ring-2 focus:ring-[#8B4513]/30 transition-all placeholder:text-[#9E9186]"
            />
          </div>

          <Link
            href="/ingest"
            className="shrink-0 px-4 py-2 bg-[#8B4513] hover:bg-[#72380F] text-white text-xs font-semibold rounded-full shadow-sm transition-colors cursor-pointer"
          >
            + Ingest Folio
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-10">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#ECE6DC] pb-6">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#2A1F18] mb-1.5">
              Archival Repository Catalog
            </h1>
            <p className="text-sm text-[#70665E]">
              Explore preserved classical manuscripts, liturgical verse, and
              regional oral folklore.
            </p>
          </div>
          <div className="text-xs text-[#8C827A] font-mono">
            Showing{" "}
            <strong className="text-[#3D2E24]">{filteredItems.length}</strong>{" "}
            of {items.length} records
          </div>
        </div>

        {loading ? (
          <div className="min-h-[400px] flex flex-col items-center justify-center gap-3 text-[#8C827A]">
            <Loader2 className="w-6 h-6 animate-spin text-[#8B4513]" />
            <span className="text-xs">
              Loading live archival records from Supabase...
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-8">
            {/* Left Sidebar: Filter Facets (3 Columns) */}
            <aside className="col-span-12 lg:col-span-3 space-y-6">
              <div className="bg-white p-5 rounded-xl border border-[#ECE6DC] shadow-sm">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#F4EFEA]">
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9E9186]">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#8B4513]" />
                    Facet Filters
                  </span>
                  {(selectedLanguage !== "All" ||
                    selectedGenre !== "All" ||
                    searchQuery !== "") && (
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-1 text-[11px] text-[#8B4513] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  )}
                </div>

                {/* Language Facet */}
                <div className="mb-6">
                  <h2 className="text-xs font-semibold text-[#5C534C] mb-2.5">
                    Language & Script
                  </h2>
                  <div className="space-y-1">
                    {languages.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLanguage(lang)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
                          selectedLanguage === lang
                            ? "bg-[#8B4513] text-white font-medium"
                            : "text-[#5C534C] hover:bg-[#F6F3EE]"
                        }`}
                      >
                        <span>{lang}</span>
                        <span
                          className={`text-[10px] ${selectedLanguage === lang ? "text-white/80" : "text-[#9E9186]"}`}
                        >
                          {lang === "All"
                            ? items.length
                            : items.filter((i) => i.language === lang).length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Genre / Form Facet */}
                <div>
                  <h2 className="text-xs font-semibold text-[#5C534C] mb-2.5">
                    Literary Form
                  </h2>
                  <div className="space-y-1">
                    {genres.map((genre) => (
                      <button
                        key={genre}
                        onClick={() => setSelectedGenre(genre)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between cursor-pointer ${
                          selectedGenre === genre
                            ? "bg-[#8B4513] text-white font-medium"
                            : "text-[#5C534C] hover:bg-[#F6F3EE]"
                        }`}
                      >
                        <span>{genre}</span>
                        <span
                          className={`text-[10px] ${selectedGenre === genre ? "text-white/80" : "text-[#9E9186]"}`}
                        >
                          {genre === "All"
                            ? items.length
                            : items.filter((i) => i.category === genre).length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Results Panel (9 Columns) */}
            <section className="col-span-12 lg:col-span-9">
              {filteredItems.length === 0 ? (
                <div className="bg-white rounded-xl border border-[#ECE6DC] p-12 text-center">
                  <p className="text-sm text-[#70665E] mb-2">
                    No matching archival manuscripts found.
                  </p>
                  <button
                    onClick={handleReset}
                    className="text-xs text-[#8B4513] font-semibold underline cursor-pointer"
                  >
                    Clear search and filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredItems.map((item) => (
                    <article
                      key={item.id}
                      className="bg-white rounded-xl border border-[#ECE6DC] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#9E9186] mb-2.5">
                          <span className="font-semibold text-[#8B4513] tracking-wide uppercase text-[11px]">
                            {item.century}
                          </span>
                          <span className="bg-[#FAF7F2] border border-[#EDE7DD] px-2 py-0.5 rounded text-[11px]">
                            {item.language}
                          </span>
                        </div>

                        <h3 className="font-serif text-lg font-bold text-[#2A1F18] mb-1 group-hover:text-[#8B4513] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs italic text-[#70665E] mb-3">
                          {item.transliteratedTitle}
                        </p>

                        <p className="text-xs text-[#5C534C] line-clamp-3 mb-4 bg-[#FDFBF7] p-3 rounded-lg border border-[#F0EBE1] italic leading-relaxed">
                          "{item.transcript}"
                        </p>
                      </div>

                      <div className="border-t border-[#F2ECE2] pt-4 mt-2 space-y-2.5 text-xs text-[#70665E]">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#9E9186] shrink-0" />
                          <span className="truncate">
                            {item.holdingInstitution}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-[#F4EFEA] px-2 py-0.5 rounded text-[#6E5D4F]">
                            <ShieldCheck className="w-3 h-3 text-[#8B4513]" />
                            {item.rights}
                          </span>

                          <Link
                            href={`/archive/${item.id}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B4513] hover:text-[#64320E] transition-colors cursor-pointer"
                          >
                            Examine Folio →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
