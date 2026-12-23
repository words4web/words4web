import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Eye, Layers, Sparkles, X } from "lucide-react";
import templateData from "../../data/pyramidTemplates.json";

type CategoryId = "business" | "ecommerce" | "portfolio";
type TierId = "basic" | "premium" | "premiumPlus";

interface TemplateItem {
  code: string;
  name: string;
  style: string;
}

export function PyramidTemplates() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("business");
  const [selectedTier, setSelectedTier] = useState<TierId>("premium");
  const [previewTemplate, setPreviewTemplate] = useState<{
    item: TemplateItem;
    tierName: string;
    tierPrice: number;
  } | null>(null);

  const currentCategory =
    templateData.categories.find((c) => c.id === activeCategory) ??
    templateData.categories[0];

  const currentTier =
    templateData.tiers.find((t) => t.id === selectedTier) ??
    templateData.tiers[0];

  const currentTemplates: TemplateItem[] =
    currentTier.templates[activeCategory] ?? [];

  return (
    <section
      id="templates"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <span className="text-xs font-display tracking-[0.25em] text-[#9D4EDD] [html.pyramid-light_&]:text-[#7C2AE8] uppercase">
            {templateData.totalTemplates} Ready-Made Templates • One-Time Fee
          </span>
          <h2 className="font-display text-4xl sm:text-5xl tracking-wider text-gold-purple-gradient">
            CHOOSE YOUR TEMPLATE
          </h2>
          <p className="font-serif text-[#CFC6E3] [html.pyramid-light_&]:text-[#4A3D66] text-sm sm:text-base max-w-xl">
            Pick a website category, compare Basic, Premium, and Premium Plus
            template tiers, and preview the 5 templates inside each tier.
          </p>
        </div>

        <div
          className="inline-flex self-start md:self-auto p-1.5 rounded-full bg-[#140E24] [html.pyramid-light_&]:bg-white/90 border border-[#E5C158]/25 [html.pyramid-light_&]:border-[#7C2AE8]/25"
          role="tablist"
          aria-label="Template Categories">
          {templateData.categories.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id as CategoryId)}
                className={`px-4 py-2 rounded-full font-display tracking-wider text-xs sm:text-sm transition-all cursor-pointer ${
                  active
                    ? "bg-[#E5C158] text-[#090612] font-bold shadow-[0_0_20px_rgba(229,193,88,0.35)]"
                    : "text-[#CFC6E3] [html.pyramid-light_&]:text-[#4A3D66] hover:text-white [html.pyramid-light_&]:hover:text-[#1A102B]"
                }`}>
                {cat.shortLabel.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category core features strip */}
      <div className="mb-10 flex flex-wrap items-center gap-2.5">
        {currentCategory.coreFeatures.map((feat) => (
          <span
            key={feat}
            className="inline-flex items-center gap-2 rounded-full border border-[#9D4EDD]/30 [html.pyramid-light_&]:border-[#7C2AE8]/25 bg-[#120C21]/75 [html.pyramid-light_&]:bg-white/80 px-3.5 py-1.5 text-xs font-serif text-[#CFC6E3] [html.pyramid-light_&]:text-[#4A3D66]">
            <Check className="w-3.5 h-3.5 text-[#F7E396] [html.pyramid-light_&]:text-[#8F6800]" />
            {feat}
          </span>
        ))}
      </div>

      {/* 3-tier comparison cards */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {templateData.tiers.map((tier) => {
          const isSelected = tier.id === selectedTier;
          const isFeatured = Boolean(tier.featured);

          return (
            <motion.article
              key={tier.id}
              onClick={() => setSelectedTier(tier.id as TierId)}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className={`relative flex flex-col rounded-3xl p-7 sm:p-8 backdrop-blur-xl transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-gradient-to-b from-[#1E1338] to-[#110B20] [html.pyramid-light_&]:from-white [html.pyramid-light_&]:to-[#FAF7F0] border-2 border-[#E5C158] shadow-[0_0_45px_rgba(229,193,88,0.2)]"
                  : "bg-[#120C21]/90 [html.pyramid-light_&]:bg-white/85 border border-[#9D4EDD]/30 [html.pyramid-light_&]:border-[#7C2AE8]/25 hover:border-[#E5C158]/60"
              }`}>
              <div
                className={`absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl rounded-tr-3xl flex items-center gap-2 ${
                  isFeatured
                    ? "bg-[#E5C158] text-[#090612]"
                    : "bg-[#1A1230] [html.pyramid-light_&]:bg-[#F3ECFC] border-b border-l border-[#9D4EDD]/30 [html.pyramid-light_&]:border-[#7C2AE8]/20 text-[#D6CEE8] [html.pyramid-light_&]:text-[#5A189A]"
                }`}>
                <span className="text-[11px] font-display tracking-widest font-bold">
                  {tier.badge.toUpperCase()}
                </span>
              </div>

              <h3 className="font-display text-2xl tracking-widest text-[#F7E396] [html.pyramid-light_&]:text-[#8F6800] mt-2">
                {tier.name.toUpperCase()}
              </h3>
              <div className="flex items-baseline gap-2.5 mt-4">
                <span className="font-display text-5xl text-white [html.pyramid-light_&]:text-[#1A102B]">
                  {templateData.currency}
                  {tier.price}
                </span>
                <span className="text-xs text-[#B5A9D1] [html.pyramid-light_&]:text-[#4A3D66] font-serif">
                  one-time fee
                </span>
              </div>
              <p className="text-xs sm:text-sm font-serif text-[#B5A9D1] [html.pyramid-light_&]:text-[#4A3D66] mt-3 leading-relaxed">
                {tier.tagline}
              </p>

              <div className="my-6 border-t border-dotted border-[#E5C158]/25" />

              <ul className="space-y-3 text-sm mb-8 flex-1">
                {tier.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[#E2E8F0] [html.pyramid-light_&]:text-[#241638]">
                    <span className="w-5 h-5 mt-0.5 rounded-full bg-[#E5C158]/20 text-[#F7E396] [html.pyramid-light_&]:text-[#8F6800] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTier(tier.id as TierId);
                }}
                className={`w-full py-3.5 rounded-full font-display tracking-widest text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  isSelected
                    ? "bg-[#E5C158] text-[#090612] font-bold shadow-[0_0_24px_rgba(229,193,88,0.35)]"
                    : "border border-[#E5C158]/50 text-[#F7E396] [html.pyramid-light_&]:text-[#5A189A] [html.pyramid-light_&]:border-[#7C2AE8]/40 hover:bg-[#E5C158] hover:text-[#090612]"
                }`}>
                <Layers className="w-4 h-4" />
                {isSelected ? "SHOWING 5 TEMPLATES" : "VIEW 5 TEMPLATES"}
              </button>
            </motion.article>
          );
        })}
      </div>

      {/* Interactive template showcase for selected category + tier */}
      <div className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-white [html.pyramid-light_&]:text-[#1A102B]">
              {currentCategory.name.toUpperCase()} —{" "}
              <span className="text-[#F7E396] [html.pyramid-light_&]:text-[#7C2AE8]">
                {currentTier.name.toUpperCase()} TEMPLATES
              </span>
            </h3>
            <p className="text-xs sm:text-sm font-serif text-[#B5A9D1] [html.pyramid-light_&]:text-[#4A3D66] mt-1">
              Click any template below to preview its details.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C158]/35 bg-[#E5C158]/10 px-4 py-1.5 text-xs font-display tracking-widest text-[#F7E396] [html.pyramid-light_&]:text-[#8F6800]">
            <Sparkles className="w-3.5 h-3.5" />
            {templateData.currency}
            {currentTier.price} ONE-TIME
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${selectedTier}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {currentTemplates.map((tpl) => (
              <button
                key={tpl.code}
                type="button"
                onClick={() =>
                  setPreviewTemplate({
                    item: tpl,
                    tierName: currentTier.name,
                    tierPrice: currentTier.price,
                  })
                }
                className="group relative flex flex-col text-left rounded-2xl border border-[#9D4EDD]/30 [html.pyramid-light_&]:border-[#7C2AE8]/25 bg-[#120C21]/90 [html.pyramid-light_&]:bg-white/90 p-4 transition-all duration-150 hover:-translate-y-1 hover:border-[#E5C158] hover:shadow-[0_12px_28px_rgba(124,42,232,0.22)] cursor-pointer">
                <div className="relative h-28 w-full rounded-xl bg-gradient-to-br from-[#231542] via-[#170F2B] to-[#0D0818] [html.pyramid-light_&]:from-[#F3ECFC] [html.pyramid-light_&]:to-[#EBD082]/45 border border-white/10 [html.pyramid-light_&]:border-[#7C2AE8]/15 overflow-hidden flex items-center justify-center mb-3">
                  <span className="font-display text-lg tracking-widest text-[#F7E396]/70 [html.pyramid-light_&]:text-[#5A189A]/70 group-hover:scale-110 transition-transform">
                    {tpl.code}
                  </span>
                  <span className="absolute inset-0 bg-[#090612]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-display tracking-widest text-[#F7E396]">
                    <Eye className="w-3.5 h-3.5" />
                    PREVIEW
                  </span>
                </div>
                <div className="font-display text-base tracking-wider text-white [html.pyramid-light_&]:text-[#1A102B]">
                  {tpl.name}
                </div>
                <div className="text-xs font-serif text-[#B5A9D1] [html.pyramid-light_&]:text-[#4A3D66] mt-0.5">
                  {tpl.style}
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Preview modal */}
      <AnimatePresence>
        {previewTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewTemplate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-[#120C21] [html.pyramid-light_&]:bg-white border border-[#E5C158]/50 p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/15 [html.pyramid-light_&]:border-black/10 text-[#CFC6E3] [html.pyramid-light_&]:text-[#4A3D66] hover:text-[#F7E396] flex items-center justify-center cursor-pointer">
                <X className="w-4 h-4" />
              </button>

              <span className="text-xs font-display tracking-[0.22em] text-[#9D4EDD] [html.pyramid-light_&]:text-[#7C2AE8] uppercase">
                {currentCategory.name} • {previewTemplate.tierName} Tier
              </span>
              <h4 className="font-display text-3xl tracking-wider text-[#F7E396] [html.pyramid-light_&]:text-[#1A102B] mt-1">
                {previewTemplate.item.name}
              </h4>
              <p className="text-sm font-serif text-[#CFC6E3] [html.pyramid-light_&]:text-[#4A3D66] mt-1">
                Style: {previewTemplate.item.style} ({previewTemplate.item.code}
                )
              </p>

              <div className="mt-5 h-44 rounded-2xl bg-gradient-to-br from-[#231542] via-[#170F2B] to-[#0D0818] [html.pyramid-light_&]:from-[#F3ECFC] [html.pyramid-light_&]:to-[#EBD082]/45 border border-[#E5C158]/25 flex flex-col items-center justify-center text-center px-4">
                <span className="font-display text-2xl tracking-widest text-[#F7E396] [html.pyramid-light_&]:text-[#5A189A]">
                  {previewTemplate.item.code}
                </span>
                <span className="text-xs font-serif text-[#CFC6E3]/80 [html.pyramid-light_&]:text-[#4A3D66] mt-1.5">
                  Live preview screenshot coming soon
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-serif text-[#B5A9D1] [html.pyramid-light_&]:text-[#4A3D66]">
                    One-time template fee
                  </div>
                  <div className="font-display text-2xl text-white [html.pyramid-light_&]:text-[#1A102B]">
                    {templateData.currency}
                    {previewTemplate.tierPrice}
                  </div>
                </div>
                <button
                  type="button"
                  data-prebook-trigger
                  data-category={`${currentCategory.name} Website`}
                  data-plan={`${previewTemplate.tierName} Template (${templateData.currency}${previewTemplate.tierPrice}) — ${previewTemplate.item.name}`}
                  onClick={() => setPreviewTemplate(null)}
                  className="btn-gold-shimmer px-6 py-3 rounded-full font-display tracking-widest text-xs sm:text-sm text-[#090612] font-bold shadow-[0_0_24px_rgba(229,193,88,0.35)] hover:scale-[1.03] transition-transform cursor-pointer">
                  PRE-BOOK THIS TEMPLATE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
