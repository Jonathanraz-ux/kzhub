"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Maximize2, X } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ExplorationPhoto {
  id: string;
  src: string;
  titleKey:
    | "explorationPhoto1Title"
    | "explorationPhoto2Title"
    | "explorationPhoto3Title";
  captionKey:
    | "explorationPhoto1Caption"
    | "explorationPhoto2Caption"
    | "explorationPhoto3Caption";
  objectPosition?: string;
}

const EXPLORATION_PHOTOS: ExplorationPhoto[] = [
  {
    id: "gallery-inspection",
    src: "/images/exploration/exploration-team-gallery.jpeg",
    titleKey: "explorationPhoto1Title",
    captionKey: "explorationPhoto1Caption",
    objectPosition: "object-top",
  },
  {
    id: "shaft-excavation",
    src: "/images/exploration/exploration-shaft-excavation.jpeg",
    titleKey: "explorationPhoto2Title",
    captionKey: "explorationPhoto2Caption",
    objectPosition: "object-center",
  },
  {
    id: "pump-logistics",
    src: "/images/exploration/exploration-pump-pit.jpeg",
    titleKey: "explorationPhoto3Title",
    captionKey: "explorationPhoto3Caption",
    objectPosition: "object-center",
  },
];

const ExplorationProjects: React.FC = () => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<ExplorationPhoto | null>(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, close]);

  return (
    <section
      id="exploration-projects"
      className="py-16 md:py-28 bg-background relative overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/3 right-0 w-[420px] h-[420px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-12 left-0 w-72 h-72 bg-emerald-500/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="inline-flex items-center gap-2 text-gold-400 text-sm font-medium tracking-[0.2em] uppercase mb-4">
            <Compass size={14} className="shrink-0" />
            <span>{t.explorationLabel}</span>
          </p>
          <h2 className="text-3xl md:text-5xl text-cream mb-4 font-serif">
            {t.explorationTitle}
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-sm md:text-base">
            {t.explorationDesc}
          </p>
        </motion.div>

        {/* 3-Photo Field Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPLORATION_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelected(photo)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] hover:border-gold-500/30 transition-all duration-300 shadow-lg shadow-black/30 text-left cursor-pointer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-graphite">
                <SafeImage
                  src={photo.src}
                  alt={t[photo.titleKey]}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-cover ${photo.objectPosition ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 p-2 rounded-full bg-graphite/70 backdrop-blur-md border border-white/10 text-cream/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 size={14} />
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-center">
                <h3 className="text-lg font-serif text-cream font-semibold mb-1.5 group-hover:text-gold-300 transition-colors">
                  {t[photo.titleKey]}
                </h3>
                <p className="text-cream/55 text-xs sm:text-sm leading-relaxed">
                  {t[photo.captionKey]}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/10 bg-graphite shadow-2xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-graphite/80 backdrop-blur-md border border-white/15 text-cream hover:text-gold-400 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="relative w-full aspect-[16/10] bg-black">
                <SafeImage
                  src={selected.src}
                  alt={t[selected.titleKey]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-white/[0.08]">
                <h3 className="text-xl font-serif text-cream font-semibold mb-1">
                  {t[selected.titleKey]}
                </h3>
                <p className="text-cream/65 text-sm">
                  {t[selected.captionKey]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ExplorationProjects;
