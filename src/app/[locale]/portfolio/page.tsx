"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { MoveUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PORTFOLIO, type PortfolioProject } from "@/content/portfolio";

/**
 * One project in the grid. Links to the live site when there is one; projects
 * that are offline show the same card without a link.
 * @param props - Card props.
 * @param props.project - The portfolio entry to show.
 * @param props.kind - Translated kind label, for example "Website".
 * @param props.summary - Translated one-line description of the work.
 * @param props.visitLabel - Translated "Visit site" text.
 * @param props.large - True for the two featured cards at the top, which get a wider image.
 * @param props.priority - True to load the image right away (cards visible without scrolling).
 */
function ProjectCard({
  project,
  kind,
  summary,
  visitLabel,
  large = false,
  priority = false,
}: {
  project: PortfolioProject;
  kind: string;
  summary: string;
  visitLabel: string;
  large?: boolean;
  priority?: boolean;
}) {
  const body = (
    <>
      <div
        className={`relative overflow-hidden bg-[#F1EFEA] dark:bg-white/5 ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}
      >
        <Image
          src={project.image}
          alt={`${project.title}: ${summary}`}
          fill
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
          priority={priority}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className={large ? "p-7 lg:p-8" : "p-6"}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">{kind}</p>
        <h3 className={`mt-2 font-semibold tracking-tight ${large ? "text-[26px] lg:text-[30px]" : "text-[20px]"}`}>
          {project.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#0F0F10]/70 dark:text-white/70">{summary}</p>
        {project.url && (
          <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0F0F10] transition-colors group-hover:text-[#C8102E] dark:text-white">
            {visitLabel} <MoveUpRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </>
  );

  const shell =
    "group block h-full overflow-hidden rounded-2xl border border-[#0F0F10]/10 bg-white/40 transition-all dark:border-white/10 dark:bg-white/[0.02]";

  return project.url ? (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${shell} hover:-translate-y-1 hover:border-[#C8102E]/40 hover:shadow-[0_30px_60px_-20px_rgba(200,16,46,0.3)]`}
    >
      {body}
    </a>
  ) : (
    <div className={shell}>{body}</div>
  );
}

const PortfolioPage = () => {
  const t = useTranslations("Portfolio");
  const live = PORTFOLIO.filter((p) => p.url);
  const featured = live.slice(0, 2);
  const rest = live.slice(2);
  // Earlier client work whose sites are not online right now
  const earlier = PORTFOLIO.filter((p) => !p.url);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F6] text-[#0F0F10] antialiased dark:bg-[#0A0A0B] dark:text-[#F4F4F5]">
      {/* Hero, same design language as the home page */}
      <section className="relative overflow-hidden px-5 pb-14 pt-20 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full bg-[#C8102E]/15 blur-[140px] dark:bg-[#C8102E]/10" />
        <div className="relative mx-auto max-w-7xl">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl font-light leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: "clamp(40px, 7vw, 100px)" }}
          >
            {t("title")} <em className="font-normal italic text-[#C8102E]">{t("title2")}.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-8 max-w-2xl text-[16px] leading-relaxed text-[#0F0F10]/70 dark:text-white/70 lg:text-[18px]"
          >
            {t("sub")}
          </motion.p>
        </div>
      </section>

      {/* Latest work: two large cards */}
      <section className="px-5 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#0F0F10]/60 dark:text-white/60">
            {t("featured")}
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                kind={t(`kinds.${project.kind}`)}
                summary={t(`items.${project.slug}`)}
                visitLabel={t("visit")}
                large
                priority
              />
            ))}
          </div>
        </div>
      </section>

      {/* Everything else */}
      <section className="px-5 pt-16 lg:px-10 lg:pt-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#0F0F10]/60 dark:text-white/60">
            {t("more")}
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                kind={t(`kinds.${project.kind}`)}
                summary={t(`items.${project.slug}`)}
                visitLabel={t("visit")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Earlier work, four across */}
      <section className="px-5 pb-20 pt-16 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#0F0F10]/60 dark:text-white/60">
            {t("earlier")}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {earlier.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                kind={t(`kinds.${project.kind}`)}
                summary={t(`items.${project.slug}`)}
                visitLabel={t("visit")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Templates and contact */}
      <section className="border-t border-[#0F0F10]/10 px-5 py-16 dark:border-white/10 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#0F0F10]/10 p-8 dark:border-white/10 lg:p-10">
            <h2 className="text-[26px] font-semibold tracking-tight lg:text-[30px]">{t("templatesTitle")}</h2>
            <p className="mt-3 max-w-lg text-[15.5px] leading-relaxed text-[#0F0F10]/70 dark:text-white/70">
              {t("templatesDesc")}
            </p>
            {/* /templates lives outside the language folders, so this is a plain anchor */}
            <a
              href="/templates"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#0F0F10]/15 px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.16em] hover:border-[#C8102E] hover:text-[#C8102E] dark:border-white/20"
            >
              {t("templatesBtn")} <MoveUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#0F0F10] p-8 text-white dark:bg-white/[0.06] lg:p-10">
            <h2 className="font-light leading-[1.05] tracking-[-0.01em]" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>
              {t("ctaTitle")}
            </h2>
            <div>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C8102E] px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#9F0F24]"
              >
                {t("ctaBtn")} <MoveUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
