"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Gem } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const SPECIMENS_IMAGE = "/images/resources/mineral-specimens.jpeg";

interface SpecimenItem {
  num: string;
  topClass: string;
  nameKey: "specimen1Name" | "specimen2Name" | "specimen3Name" | "specimen4Name";
  tagKey: "specimen1Tag" | "specimen2Tag" | "specimen3Tag" | "specimen4Tag";
  descKey: "specimen1Desc" | "specimen2Desc" | "specimen3Desc" | "specimen4Desc";
}

const SPECIMENS: SpecimenItem[] = [
  {
    num: "01",
    topClass: "top-[16%]",
    nameKey: "specimen1Name",
    tagKey: "specimen1Tag",
    descKey: "specimen1Desc",
  },
  {
    num: "02",
    topClass: "top-[39%]",
    nameKey: "specimen2Name",
    tagKey: "specimen2Tag",
    descKey: "specimen2Desc",
  },
  {
    num: "03",
    topClass: "top-[57%]",
    nameKey: "specimen3Name",
    tagKey: "specimen3Tag",
    descKey: "specimen3Desc",
  },
  {
    num: "04",
    topClass: "top-[81%]",
    nameKey: "specimen4Name",
    tagKey: "specimen4Tag",
    descKey: "specimen4Desc",
  },
];

const MineralSpecimens: React.FC = () => {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section
      id="mineral-specimens"
      className="py-16 md:py-28 bg-anthracite relative overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-0 w-[420px] h-[420px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-16 right-0 w-72 h-72 bg-emerald-500/4 rounded-full blur-[120px] pointer-events-none" />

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
            <Gem size={14} className="shrink-0" />
            <span>{t.specimensLabel}</span>
          </p>
          <h2 className="text-3xl md:text-5xl text-cream mb-4 font-serif">
            {t.specimensTitle}
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-sm md:text-base">
            {t.specimensDesc}
          </p>
        </motion.div>

        {/* Two-column showcase: Portrait Specimen Photo + Ordered Cards */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column — Vertical Portrait Photo */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] aspect-[460/1024] rounded-2xl overflow-hidden border border-white/[0.1] bg-graphite shadow-2xl shadow-black/50">
              <SafeImage
                src={SPECIMENS_IMAGE}
                alt={t.specimensImageAlt}
                fill
                sizes="(max-width: 1024px) 360px, 360px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/70 via-transparent to-graphite/20 pointer-events-none" />

              {/* Top Order Pill */}
              <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-graphite/80 backdrop-blur-md border border-gold-500/25 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                {t.specimensOrderHint}
              </div>

              {/* Vertical Specimen Markers (01 -> 04) */}
              {SPECIMENS.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`absolute left-3.5 -translate-y-1/2 inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md transition-all duration-200 cursor-pointer ${item.topClass} ${
                      isActive
                        ? "bg-gold-500 text-graphite shadow-lg shadow-gold-500/30 scale-105"
                        : "bg-graphite/80 text-cream/85 border border-white/15 hover:border-gold-500/40"
                    }`}
                  >
                    <span>{item.num}</span>
                    <span className="text-[11px] font-medium">
                      {t[item.nameKey]}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column — 4 Ordered Mineral Cards */}
          <motion.div
            className="lg:col-span-7 space-y-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {SPECIMENS.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <div
                  key={item.num}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border-gold-500/40 bg-white/[0.05] shadow-lg shadow-black/30"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/15"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-gold-500 text-graphite"
                            : "bg-gold-500/10 text-gold-400 border border-gold-500/20"
                        }`}
                      >
                        {item.num}
                      </span>
                      <h3 className="text-xl font-serif text-cream font-semibold">
                        {t[item.nameKey]}
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-medium uppercase tracking-wider bg-black/50 text-gold-400 border border-gold-500/20">
                      {t[item.tagKey]}
                    </span>
                  </div>
                  <p className="text-cream/60 text-sm leading-relaxed pl-11">
                    {t[item.descKey]}
                  </p>
                </div>
              );
            })}

            <div className="pt-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gold-500 text-graphite text-sm font-semibold hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
              >
                <span>{t.specimensCta}</span>
                <ArrowRight
                  size={15}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MineralSpecimens;
