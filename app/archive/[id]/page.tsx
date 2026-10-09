import { Suspense } from "react";
import Viewer from "./Viewer";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Share2 } from "lucide-react";
import { notFound } from "next/navigation";
import ShareButton from "./ShareButton";
import { supabase } from "@/lib/supabase";

async function ArchiveContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ id: string }>;
}) {
  const { id } = await paramsPromise;

  // Fetch the record live from Supabase
  const { data: item, error } = await supabase
    .from("archival_items")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !item) {
    notFound();
  }

  // Format database snake_case to display fields
  const formattedItem = {
    ...item,
    transliteratedTitle: item.transliterated_title,
    holdingInstitution: item.holding_institution,
  };

  return (
    <>
      {/* Top Header */}
      <header className="border-b border-[#E8E2D8] bg-white/80 backdrop-blur-md px-8 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#8B4513] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </Link>
          <span className="text-[#C2B7A8]">|</span>
          <span className="text-xs font-mono text-[#8C827A]">
            ARK: ark:/12148/{formattedItem.id}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ShareButton title={formattedItem.title} />
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-8 pt-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Left Column (7 cols): Deep Zoom Viewer */}
          <section className="col-span-12 lg:col-span-7 space-y-4">
            <Viewer tileSource={formattedItem.image} />
            <div className="bg-[#FAF8F5] border border-[#ECE6DC] p-4 rounded-xl text-xs text-[#70665E] flex justify-between items-center">
              <span>Deep-Zoom Image Engine: OpenSeadragon</span>
              <span className="font-mono text-[11px] bg-[#EFE9DF] px-2 py-0.5 rounded">
                DZI / IIIF Compliant
              </span>
            </div>
          </section>

          {/* Right Column (5 cols): Dublin Core Archival Drawer */}
          <aside className="col-span-12 lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#ECE6DC] p-6 rounded-xl shadow-sm">
              <span className="text-[11px] font-semibold text-[#8B4513] uppercase tracking-wider">
                {formattedItem.category}
              </span>
              <h1 className="font-serif text-2xl font-bold text-[#2A1F18] mt-1 mb-1">
                {formattedItem.title}
              </h1>
              <p className="text-sm italic text-[#70665E] mb-6">
                {formattedItem.transliteratedTitle}
              </p>

              {/* Transcription Preview */}
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#9E9186] mb-2">
                  Archival Transcription
                </h3>
                <blockquote className="p-3 bg-[#FDFBF7] border-l-2 border-[#8B4513] text-xs text-[#4A423B] leading-relaxed italic">
                  "{formattedItem.transcript}"
                </blockquote>
              </div>

              {/* Dublin Core Metadata Table */}
              <div className="border-t border-[#F0EBE1] pt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#9E9186] mb-3">
                  Dublin Core Metadata (Qualified)
                </h3>
                <dl className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#F7F4EE]">
                    <dt className="text-[#8C827A]">Creator</dt>
                    <dd className="font-medium text-[#2C2825] text-right">
                      {formattedItem.creator}
                    </dd>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F7F4EE]">
                    <dt className="text-[#8C827A]">Date / Period</dt>
                    <dd className="font-medium text-[#2C2825]">
                      {formattedItem.era} ({formattedItem.century})
                    </dd>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F7F4EE]">
                    <dt className="text-[#8C827A]">Language & Script</dt>
                    <dd className="font-medium text-[#2C2825]">
                      {formattedItem.language}
                    </dd>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F7F4EE]">
                    <dt className="text-[#8C827A]">Physical Medium</dt>
                    <dd className="font-medium text-[#2C2825] text-right">
                      {formattedItem.medium}
                    </dd>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#F7F4EE]">
                    <dt className="text-[#8C827A]">Repository</dt>
                    <dd className="font-medium text-[#2C2825] text-right">
                      {formattedItem.holdingInstitution}
                    </dd>
                  </div>
                  <div className="flex justify-between py-1">
                    <dt className="text-[#8C827A]">Rights Assessment</dt>
                    <dd className="font-medium text-[#2C2825] flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#8B4513]" />
                      {formattedItem.rights}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export default function ArchiveItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#2C2825] font-sans pb-16 antialiased">
      <Suspense
        fallback={
          <div className="min-h-[500px] flex items-center justify-center text-xs text-[#8C827A]">
            Loading archival record from Supabase...
          </div>
        }
      >
        <ArchiveContent paramsPromise={params} />
      </Suspense>
    </main>
  );
}
