"use client";
import React from "react";
import { motion } from "framer-motion";
import { expertTeam } from "@/data/mockData";
import SafeImage from "@/components/SafeImage";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const XIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const ExpertAvatar: React.FC<{ label: string; initials?: string }> = ({
  label,
  initials,
}) => (  <div
    role="img"
    aria-label={label}
    className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gold-500/[0.06] border border-gold-500/20 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:border-gold-500/40 group-hover:bg-gold-500/10"
  >
    {initials ? (
      <span className="text-gold-400/80 font-semibold text-2xl md:text-3xl tracking-widest">
        {initials}
      </span>
    ) : (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-14 h-14 md:w-16 md:h-16 text-gold-400/80"
        aria-hidden="true"
      >
        <circle cx="32" cy="24" r="9.5" />
        <path d="M15 54c2.8-10.4 9.6-15.5 17-15.5S46.2 43.6 49 54" />
      </svg>
    )}
  </div>
);

const ExpertTeam: React.FC = () => {
  const { t, locale } = useLanguage();

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="py-16 md:py-28 bg-background relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 relative z-10">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold-400 text-sm font-medium tracking-[0.2em] uppercase mb-4">
            {t.expertsLabel}
          </p>
          <h2
            id="team-heading"
            className="text-3xl md:text-5xl text-cream mb-4 font-serif"
          >
            {t.expertsTitle}
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-sm md:text-base">
            {t.expertsSubtitle}
          </p>
        </motion.div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {expertTeam.map((member, idx) => {
            const altText =
              locale === "en" ? member.photoAlt.en : member.photoAlt.fr;
            return (
              <motion.li
                key={member.id}
                className="group flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent hover:border-gold-500/25 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                {member.photo ? (
                  <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-gold-500/30 mb-6 shrink-0">
                    <SafeImage
                      src={member.photo}
                      alt={altText}
                      fill
                      sizes="(max-width: 640px) 112px, 128px"
                      className="object-cover"
                      loading="eager"
                    />
                  </div>
                ) : (
                  <div className="mb-6">
                    <ExpertAvatar
                      initials={member.initials}
                      label={
                        locale === "en"
                          ? `Illustrative portrait of ${member.name}`
                          : `Portrait illustratif de ${member.name}`
                      }
                    />
                  </div>
                )}

                <h3 className="text-base md:text-lg font-semibold text-cream font-serif mb-2">
                  {member.titleKey
                    ? `${t[member.titleKey as keyof typeof t]} `
                    : ""}
                  {member.name}
                </h3>
                <p className="text-xs md:text-sm text-cream/50 leading-relaxed max-w-[26ch] mt-auto">
                  {t[member.roleKey as keyof typeof t]}
                </p>
                {member.expertiseKey && (
                  <p className="text-xs md:text-sm text-cream/30 leading-relaxed max-w-[26ch] mt-2">
                    {t[member.expertiseKey as keyof typeof t]}
                  </p>
                )}
                {member.links && member.links.length > 0 && (
                  <div className="flex items-center justify-center gap-2 mt-4">
                    {member.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={
                          locale === "en"
                            ? `${link.type === "x" ? "X (Twitter)" : "LinkedIn"} profile of ${member.name}`
                            : `Profil ${link.type === "x" ? "X (Twitter)" : "LinkedIn"} de ${member.name}`
                        }
                        className="w-8 h-8 rounded-full border border-white/[0.08] flex items-center justify-center text-cream/40 hover:border-gold-500/40 hover:text-gold-400 transition-all duration-300"
                      >
                        {link.type === "x" ? <XIcon /> : <LinkedInIcon />}
                      </a>
                    ))}
                  </div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ExpertTeam;
