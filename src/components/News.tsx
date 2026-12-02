"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Globe,
  GraduationCap,
  Handshake,
  Newspaper,
} from "lucide-react";
import CountryFlag from "@/components/CountryFlag";
import SafeImage from "@/components/SafeImage";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const INTL_NEWS_IMAGE = "/images/projects/mining-site-landscape.jpg";
const UNIVERSITY_NEWS_IMAGE = "/images/news/kazak-university-partnership.jpg";

const News: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyDescription = async () => {
    const text = [
      t.newsIntlTitle,
      "",
      t.newsIntlDesc1,
      "",
      t.newsIntlDesc2,
      "",
      t.newsIntlPublication,
      t.newsIntlSource,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  /* Badges live in the text column's normal flow, above the partner name,
     so the photo and the faces of the subjects stay fully unobstructed. */
  const universityBadges = (
    <>
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase bg-gold-500 text-graphite rounded-md shadow-md">
        <Newspaper size={12} className="shrink-0" />
        {t.newsBadge}
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-wider uppercase bg-black/60 backdrop-blur-md text-gold-400 rounded-md border border-gold-500/20">
        <Handshake size={12} className="shrink-0" />
        {t.newsCategory}
      </span>
    </>
  );

  return (
    <section
      id="news"
      className="py-16 md:py-28 bg-background relative overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-16 right-0 w-80 h-80 bg-emerald-500/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold-400 text-sm font-medium tracking-[0.2em] uppercase mb-4">
            {t.newsLabel}
          </p>
          <h2 className="text-3xl md:text-5xl text-cream mb-4 font-serif">
            {t.newsTitle}
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-sm md:text-base">
            {t.newsDesc}
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* Featured News 1: International Institutional Recognition (Türkiye – Madagascar) */}
          <motion.article
            className="grid lg:grid-cols-2 rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.02] hover:border-gold-500/25 transition-colors duration-300 shadow-lg shadow-black/30"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            {/* Image column */}
            <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-full">
              <SafeImage
                src={INTL_NEWS_IMAGE}
                alt={t.newsIntlImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-graphite/15 lg:to-graphite/70" />

              {/* Institutional Bilateral Pill */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto inline-flex flex-wrap items-center gap-3 px-3.5 py-2.5 rounded-xl bg-graphite/85 backdrop-blur-md border border-white/10 shadow-xl">
                <div className="flex items-center gap-2">
                  <CountryFlag country="tr" className="w-5 h-3.5" />
                  <span className="text-xs font-medium text-cream/90">
                    Türkiye
                  </span>
                </div>
                <span className="text-gold-400/60 text-xs">•</span>
                <div className="flex items-center gap-2">
                  <CountryFlag country="mg" className="w-5 h-3.5" />
                  <span className="text-xs font-medium text-cream/90">
                    Madagascar
                  </span>
                </div>
                <span className="hidden sm:inline text-white/20 text-xs">|</span>
                <span className="text-[11px] text-gold-300/90 font-medium">
                  Dış Talepler Bülteni · p. 127
                </span>
              </div>
            </div>

            {/* Content column */}
            <div className="p-6 md:p-10 flex flex-col justify-center text-left">
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase bg-gold-500 text-graphite rounded-md shadow-md">
                  <Award size={12} className="shrink-0" />
                  {t.newsIntlBadge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-wider uppercase bg-black/60 backdrop-blur-md text-gold-400 rounded-md border border-gold-500/20">
                  <Globe size={12} className="shrink-0" />
                  {t.newsIntlCategory}
                </span>
              </div>

              <div className="inline-flex flex-wrap items-center gap-2.5 text-xs font-medium text-gold-400/90 tracking-wide uppercase mb-4">
                <CountryFlag country="tr" className="w-4 h-3" />
                <CountryFlag country="mg" className="w-4 h-3" />
                <span>{t.newsIntlCountries}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif text-cream font-bold leading-snug mb-4">
                {t.newsIntlTitle}
              </h3>

              <div className="space-y-3 text-cream/65 text-sm md:text-base leading-relaxed">
                <p>{t.newsIntlDesc1}</p>
                <p>{t.newsIntlDesc2}</p>
              </div>

              {/* Official Publication & Source */}
              <div className="mt-6 pt-4 border-t border-white/[0.08] space-y-1.5 text-xs text-cream/55">
                <div className="flex items-center gap-2 text-gold-300/80 font-medium">
                  <BookOpen size={13} className="shrink-0" />
                  <span>{t.newsIntlPublication}</span>
                </div>
                <div className="flex items-start gap-2">
                  <CountryFlag country="tr" className="w-3.5 h-2.5 mt-0.5" />
                  <span>{t.newsIntlSource}</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gold-500 text-graphite text-sm font-semibold hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
                >
                  <span>{t.newsCta}</span>
                  <ArrowRight
                    size={15}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
                <button
                  type="button"
                  onClick={handleCopyDescription}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-white/[0.12] bg-white/[0.03] text-xs sm:text-sm font-medium text-cream/80 hover:text-gold-300 hover:border-gold-500/30 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check size={14} className="shrink-0 text-emerald-400" />
                  ) : (
                    <Copy size={14} className="shrink-0 text-gold-400" />
                  )}
                  <span>
                    {copied ? t.newsIntlCopiedCta : t.newsIntlCopyCta}
                  </span>
                </button>
              </div>
            </div>
          </motion.article>

          {/* Featured News 2: University of Antananarivo Partnership */}
          <motion.article
            className="grid lg:grid-cols-2 rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.02] hover:border-gold-500/25 transition-colors duration-300 shadow-lg shadow-black/30"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            {/* Image column */}
            <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-full">
              <SafeImage
                src={UNIVERSITY_NEWS_IMAGE}
                alt={t.newsImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-graphite/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-graphite/60" />
            </div>

            {/* Content column */}
            <div className="p-6 md:p-10 flex flex-col justify-center text-left">
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                {universityBadges}
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-medium text-gold-400/80 tracking-wide uppercase mb-4">
                <GraduationCap size={14} className="shrink-0" />
                <span>{t.newsPartner}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif text-cream font-bold leading-snug mb-4">
                {t.newsItemTitle}
              </h3>

              <p className="text-cream/60 text-sm md:text-base leading-relaxed">
                {t.newsItemDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gold-500 text-graphite text-sm font-semibold hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
                >
                  <span>{t.newsCta}</span>
                  <ArrowRight
                    size={15}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 text-sm text-cream/50 hover:text-gold-400 transition-colors"
                >
                  <span>{t.newsPortfolioCta}</span>
                  <ArrowRight size={14} className="shrink-0" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default News;
