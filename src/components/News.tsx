"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Handshake, Newspaper } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const NEWS_IMAGE = "/images/news/kazak-university-partnership.jpg";

const News: React.FC = () => {
  const { t } = useLanguage();

  /* Badges are reused: overlaid on the photo on desktop, in normal flow on
     mobile so they can never cover the faces of the subjects. */
  const badges = (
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

        {/* Featured news article */}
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
              src={NEWS_IMAGE}
              alt={t.newsImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-graphite/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-graphite/60" />

            <div className="absolute top-4 left-4 hidden lg:flex flex-wrap items-center gap-2">
              {badges}
            </div>
          </div>

          {/* Badges in flow on mobile/tablet — keeps the photo unobstructed */}
          <div className="flex lg:hidden flex-wrap items-center gap-2 px-6 pt-6">
            {badges}
          </div>

          {/* Content column */}
          <div className="p-6 md:p-10 flex flex-col justify-center text-left">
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
    </section>
  );
};

export default News;
