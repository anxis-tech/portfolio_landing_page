import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  categoriesData,
  getCategoryBySlug,
  getCategoryProjectCount,
  getProjectsByCategory,
  profileData,
} from "@/data/portfolio";
import { ArrowLeft } from "lucide-react";
import { FooterEditorial } from "@/components/footer-editorial";
import { FreelasFloatingCTA } from "@/components/freelas-floating-cta";
import { GlobalDotBackground } from "@/components/ui/global-dot-background";
import { CategoryProjectList } from "@/components/category-project-list";
import { CategoryFilterDropdown } from "@/components/category-filter-dropdown";

import { VideoComparisons } from "@/components/video-comparisons";
import { videoCategorySlug } from "@/data/video-projects";

const categoryBanners: Partial<Record<string, { src: string; position: string }>> = {
  sistemas: { src: "/services/sistemas.jpg", position: "center 44%" },
  chatbots: { src: "/services/integracoes.jpg", position: "center" },
  "landing-pages": { src: "/services/landing-pages.jpg", position: "right 48%" },
  ecommerce: { src: "/services/ui-ux.jpg", position: "center 43%" },
  institucional: { src: "/images/projects/riosmed-saude.webp", position: "center 8%" },
  parcerias: { src: "/images/jornada-estrategica.png", position: "right 42%" },
  [videoCategorySlug]: { src: "/videos/auren/antes.jpg", position: "center 47%" },
};

type Props = {
  params: Promise<{ categoria: string }>;
};

export function generateStaticParams() {
  return categoriesData.map((cat) => ({
    categoria: cat.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const category = getCategoryBySlug(categoria);

  if (!category) {
    return {
      title: "Projetos Selecionados — Portfólio",
    };
  }

  return {
    title: `${category.title} — ${profileData.name}`,
    description: category.description,
  };
}

export default async function CategoryProjectsPage({ params }: Props) {
  const { categoria } = await params;
  const category = getCategoryBySlug(categoria);

  if (!category) {
    notFound();
  }

  const isVideoCategory = category.slug === videoCategorySlug;
  const banner = categoryBanners[category.slug];
  const projectCount = getCategoryProjectCount(category.slug);
  const projects = getProjectsByCategory(category.slug);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#121212] flex flex-col items-center selection:bg-[#d8ff7c] selection:text-neutral-950">
      {/* Fundo Interativo Global com Dots */}
      <GlobalDotBackground
        dotRadius={1.15}
        dotSpacing={19}
        cursorRadius={320}
        bulgeStrength={40}
        glowRadius={190}
        glowColor="#d8ff7c"
        dotColor="rgba(0, 0, 0, 0.12)"
        opacity={0.5}
      />

      {/* Barra Superior com Link de Retorno */}
      <div className="w-full border-b border-neutral-200/80 bg-white/85 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 py-3.5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-neutral-600 hover:text-neutral-950 transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Voltar ao portfólio</span>
          </Link>

          <Link
            href="/#projetos"
            className="text-[12px] font-medium text-neutral-500 hover:text-neutral-950 transition-colors"
          >
            Ver todos os projetos na Home
          </Link>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <main className="w-full max-w-6xl mx-auto relative min-h-[calc(100vh-60px)] px-6 pt-6 pb-12 sm:px-10 sm:pt-10 lg:px-14" style={{ zIndex: 1 }}>

        <header className={`relative isolate z-10 mx-auto mb-7 rounded-2xl bg-neutral-950 px-4 py-5 text-white sm:px-7 sm:py-6 lg:px-9 ${isVideoCategory ? "max-w-5xl" : ""}`}>
          {banner && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl">
              <div className="absolute inset-y-0 right-0 w-3/4 sm:w-3/5">
                <Image
                  src={banner.src}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 625px, (min-width: 640px) 60vw, 75vw"
                  className="object-cover"
                  style={{ objectPosition: banner.position }}
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-950/95 to-neutral-950/75 md:via-neutral-950/90 md:via-65% md:to-neutral-950/35" />
            </div>
          )}

          <h1 className="max-w-xl font-serif-editorial text-3xl leading-tight font-normal tracking-tight sm:text-4xl lg:text-[42px]">
            {category.title}
          </h1>
          <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-neutral-100 sm:text-[15px]">
            {category.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="shrink-0 font-mono text-xs text-neutral-200">
              {projectCount} {projectCount === 1 ? "projeto listado" : "projetos listados"}
            </span>

            <div className="ml-auto [&>div>div]:right-0 [&>div>div]:left-auto">
              <CategoryFilterDropdown
                categories={categoriesData}
                currentCategorySlug={category.slug}
                projectCounts={categoriesData.reduce((acc, cat) => {
                  acc[cat.slug] = getCategoryProjectCount(cat.slug);
                  return acc;
                }, {} as Record<string, number>)}
              />
            </div>
          </div>
        </header>

        {/* =========================================================================
            GRADE DE PROJETOS EM 3 COLUNAS (FULL-WIDTH, SEM SIDEBAR)
           ========================================================================= */}
        <div className="w-full">
          {isVideoCategory ? (
            <VideoComparisons />
          ) : projects.length === 0 ? (
            <div className="py-16 text-center text-neutral-500 border border-dashed border-neutral-200 rounded-2xl">
              <p>Nenhum projeto encontrado nesta categoria no momento.</p>
              <Link
                href="/"
                className="mt-4 inline-block text-neutral-900 underline font-medium text-sm"
              >
                Ver todos os projetos na página inicial
              </Link>
            </div>
          ) : (
            <CategoryProjectList projects={projects} />
          )}

          {/* Rodapé da Listagem */}
          <div className="mt-14 p-8 rounded-2xl bg-neutral-100/70 border border-neutral-200/80 text-center flex flex-col items-center">
            <h3 className="font-serif-editorial text-2xl sm:text-3xl text-neutral-950 font-normal">
              Projetos Selecionados
            </h3>
            <p className="text-[13px] text-neutral-600 mt-1.5 max-w-md">
              Trabalhos focados em precisão técnica, experiência do usuário e conversão estratégica.
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-neutral-900 hover:text-neutral-700 bg-white border border-neutral-200 px-5 py-2.5 rounded-full transition-all shadow-2xs cursor-pointer active:scale-95"
            >
              <ArrowLeft size={13} />
              <span>Voltar à página inicial</span>
            </Link>
            {isVideoCategory && <FreelasFloatingCTA placement="inline" />}
          </div>
        </div>
      </main>

      {/* Footer Editorial Escuro Unificado */}
      <FooterEditorial />
    </div>
  );
}
