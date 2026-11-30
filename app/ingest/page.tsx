"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, UploadCloud, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function IngestPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    transliteratedTitle: "",
    creator: "",
    era: "",
    century: "18th Century",
    language: "Classical Tamil",
    category: "Devotional Verse",
    medium: "",
    holdingInstitution: "",
    imageUrl: "",
    transcript: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    // Generate a unique ID (e.g., ms-1718293)
    const newId = `ms-${Date.now().toString().slice(-6)}`;

    const { error } = await supabase.from("archival_items").insert([
      {
        id: newId,
        title: formData.title,
        transliterated_title: formData.transliteratedTitle,
        creator: formData.creator,
        era: formData.era,
        century: formData.century,
        language: formData.language,
        medium: formData.medium,
        category: formData.category,
        holding_institution: formData.holdingInstitution,
        rights: "Public Domain Mark 1.0",
        image: {
          type: "image",
          url: formData.imageUrl,
        },
        transcript: formData.transcript,
      },
    ]);

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#2C2825] font-sans pb-16 antialiased">
      <header className="border-b border-[#E8E2D8] bg-white/80 backdrop-blur-md px-8 py-4 flex items-center justify-between sticky top-0 z-20">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-semibold text-[#8B4513] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Catalog
        </Link>
        <span className="text-xs font-mono text-[#8C827A]">
          Dublin Core Ingestion Portal
        </span>
      </header>

      <div className="max-w-3xl mx-auto px-6 pt-10">
        <div className="mb-8">
          <span className="text-[11px] font-semibold text-[#8B4513] uppercase tracking-wider">
            Archivist Workspace
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#2A1F18] mt-1">
            Ingest New Archival Folio
          </h1>
          <p className="text-xs text-[#70665E] mt-1">
            Capture standardized Dublin Core metadata, high-resolution scans,
            and verified verse transcriptions.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
            Error submitting to database: {errorMsg}
          </div>
        )}

        {submitted ? (
          <div className="bg-white border border-[#E0D9CE] p-10 rounded-2xl text-center space-y-4 shadow-sm">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="font-serif text-xl font-bold text-[#2A1F18]">
              Record Successfully Cataloged in PostgreSQL
            </h2>
            <p className="text-xs text-[#70665E] max-w-md mx-auto">
              The folio metadata and tile source have been persisted directly
              into Supabase according to Dublin Core ISO 15836 standards.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    title: "",
                    transliteratedTitle: "",
                    creator: "",
                    era: "",
                    century: "18th Century",
                    language: "Classical Tamil",
                    category: "Devotional Verse",
                    medium: "",
                    holdingInstitution: "",
                    imageUrl: "",
                    transcript: "",
                  });
                }}
                className="text-xs px-4 py-2 bg-[#F4EFEA] text-[#5C534C] font-semibold rounded-lg hover:bg-[#EAE4DC] cursor-pointer"
              >
                Ingest Another Record
              </button>
              <Link
                href="/"
                className="text-xs px-4 py-2 bg-[#8B4513] text-white font-semibold rounded-lg hover:bg-[#72380F] cursor-pointer"
              >
                Return to Archive
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#ECE6DC] p-8 rounded-2xl shadow-sm space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Primary Title (Original Script) *
                </label>
                <input
                  required
                  type="text"
                  value={formData.title}
                  placeholder="e.g., மேற்கு கடற்கரை பாசுரங்கள்"
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Transliterated Title (Romanized)
                </label>
                <input
                  type="text"
                  value={formData.transliteratedTitle}
                  placeholder="e.g., Kaar Kaala Paasuram"
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      transliteratedTitle: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Creator / Author *
                </label>
                <input
                  required
                  type="text"
                  value={formData.creator}
                  placeholder="e.g., Ven. Kassapa Thero"
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({ ...formData, creator: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Date / Year
                </label>
                <input
                  type="text"
                  value={formData.era}
                  placeholder="e.g., 1745 CE"
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({ ...formData, era: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Century
                </label>
                <select
                  value={formData.century}
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({ ...formData, century: e.target.value })
                  }
                >
                  <option value="16th Century">16th Century</option>
                  <option value="17th Century">17th Century</option>
                  <option value="18th Century">18th Century</option>
                  <option value="19th Century">19th Century</option>
                  <option value="20th Century">20th Century</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Language & Script
                </label>
                <select
                  value={formData.language}
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({ ...formData, language: e.target.value })
                  }
                >
                  <option value="Classical Tamil">Classical Tamil</option>
                  <option value="Classical Sinhala">Classical Sinhala</option>
                  <option value="Sanskrit">Sanskrit</option>
                  <option value="Anglo-Vernacular">Anglo-Vernacular</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Literary Form / Genre
                </label>
                <select
                  value={formData.category}
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="Devotional Verse">Devotional Verse</option>
                  <option value="Historical Chronicle">
                    Historical Chronicle
                  </option>
                  <option value="Oral Folklore">Oral Folklore</option>
                  <option value="Lyric Poetry">Lyric Poetry</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Physical Medium
                </label>
                <input
                  type="text"
                  value={formData.medium}
                  placeholder="e.g., Dried Talipot palm leaf, incised ink"
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({ ...formData, medium: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                  Holding Institution / Repository
                </label>
                <input
                  type="text"
                  value={formData.holdingInstitution}
                  placeholder="e.g., Ceylon Archive Special Collections"
                  className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      holdingInstitution: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                Deep-Zoom Image URL (IIIF / High-Res Scan) *
              </label>
              <input
                required
                type="url"
                value={formData.imageUrl}
                placeholder="https://upload.wikimedia.org/.../folio_scan.jpg"
                className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C534C] mb-1">
                Archival Transcription Text
              </label>
              <textarea
                rows={3}
                value={formData.transcript}
                placeholder="Enter transcribed lines or translated stanzas..."
                className="w-full text-xs p-2.5 bg-[#FAF8F5] border border-[#E0D9CE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#8B4513]"
                onChange={(e) =>
                  setFormData({ ...formData, transcript: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#8B4513] hover:bg-[#72380F] disabled:opacity-50 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Cataloging into PostgreSQL...
                </>
              ) : (
                <>
                  <UploadCloud className="w-4 h-4" />
                  Save to Archival Repository
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
