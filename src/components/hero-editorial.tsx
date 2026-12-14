"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { profileData } from "@/data/portfolio";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Star, FolderGit2, Clock } from "lucide-react";

export function HeroEditorial() {
  const fullText = `${profileData.headlinePrefix} ${profileData.name}.`;
  const prefix = `${profileData.headlinePrefix} `;

  const [displayText, setDisplayText] = useState(fullText);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      if (!isDeleting) {
        if (displayText.length < fullText.length) {
          setDisplayText(fullText.slice(0, displayText.length + 1));
        } else {
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, 2600);
          return;
        }
      } else {
        if (displayText.length > prefix.length) {
          setDisplayText(fullText.slice(0, displayText.length - 1));
        } else {
          timer = setTimeout(() => {
            setIsDeleting(false);
          }, 600);
          return;
        }
      }
    };

    const speed = isDeleting ? 38 : 75;
    timer = setTimeout(handleTyping, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, fullText, prefix.length]);

  return (
    <section id="inicio" className="w-full px-6 pt-28 pb-8 sm:px-10 sm:pt-36 sm:pb-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* 1. Monograma / Identidade Visual Autoral */}
        <div className="mb-5 sm:mb-6">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-neutral-950 flex items-center justify-center text-white shadow-xs group hover:scale-105 transition-transform duration-300">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 text-white"
            >
              <path d="M16 18l6-6-6-6" />
              <path d="M8 6l-6 6 6 6" />
              <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* 2. Headline Editorial e Apresentação Autoral com Efeito de Digitação */}
        <h1
          aria-label={fullText}
          className="mb-4 font-serif-editorial text-[clamp(2rem,9vw,2.75rem)] font-normal leading-[1.1] tracking-[-0.025em] text-neutral-950 md:text-5xl lg:text-[56px]"
        >
          <span aria-hidden="true">
            {prefix}
            <span className="block font-semibold md:inline">
              {displayText.slice(prefix.length)}
              <span className="ml-1 inline-block h-[0.82em] w-[3px] animate-pulse align-middle bg-neutral-900 motion-reduce:animate-none" />
            </span>
          </span>
        </h1>

        <p className="max-w-xl text-balance font-serif-editorial text-lg sm:text-[21px] leading-[1.35] text-neutral-800 tracking-[-0.015em] font-normal">
          Desenvolvedor e <span className="italic font-medium text-neutral-950">UI/UX Designer</span> construindo ferramentas que geram resultados para seu negócio ou serviço.
        </p>

        <p className="mt-3 max-w-xl text-balance text-sm text-neutral-500 leading-relaxed">
          Sites, landing pages e sistemas sob medida para gerar mais resultados de vendas, captação de leads, gerenciamento e otimização do seu fluxo de trabalho.
        </p>

        <div className="mt-8 flex flex-col items-center gap-8">
          {/* Botão CTA Principal */}
          <div className="popout-btn-container">
            <div className="popout-btn-drawer popout-transition-top" aria-hidden="true">
              cases selecionados...
            </div>

            <div className="popout-btn-drawer popout-transition-bottom" aria-hidden="true">
              ...rolar para ver ↓
            </div>

            <a
              href="#projetos"
              className="popout-btn group"
              aria-label="Navegar até a seção de projetos selecionados"
            >
              <span className="popout-btn-text">
                Ver projetos
              </span>
            </a>
          </div>

          <div className="flex flex-col items-center justify-center gap-1.5 sm:flex-row sm:gap-4">
            {/* Linha 1: Texto + Badge 99Freelas Oficial */}
            <div className="flex items-center gap-2 text-[14px] sm:text-[14.5px] text-neutral-600">
              <span className="font-medium text-neutral-800 whitespace-nowrap">
                <NumberTicker value={85} prefix="+" duration={1200} /> avaliações no
              </span>
              <a
                href="https://www.99freelas.com.br/user/anxis"
                target="_blank"
                rel="noopener noreferrer"
                title="Ver perfil oficial de Mateus Oliveira no 99Freelas"
                className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#00adef] shadow-2xs hover:brightness-110 active:scale-95 transition-all cursor-pointer shrink-0"
              >
                <Image
                  src="/badges/99freelas-logo.png"
                  alt="99Freelas"
                  width={78}
                  height={20}
                  className="h-[15px] sm:h-[16px] w-auto object-contain align-middle"
                />
              </a>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <a
                href="https://www.99freelas.com.br/user/anxis"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[15px] sm:text-[16px] font-bold text-neutral-950 font-mono tracking-tight hover:text-neutral-700 transition-colors"
              >
                <Star size={16} className="fill-amber-400 text-amber-400 shrink-0" />
                <span>5.0</span>
              </a>

              {/* Avatares de clientes sobrepostos com tamanho aprimorado (25px) */}
              <div className="flex items-center -space-x-1.5 py-0.5">
                <div className="relative w-[25px] h-[25px] sm:w-[26px] sm:h-[26px] rounded-full border-2 border-white overflow-hidden bg-neutral-200 shadow-2xs">
                  <Image src="/avatars/client-1.jpg" alt="Cliente 99Freelas" fill sizes="30px" className="object-cover" />
                </div>
                <div className="relative w-[25px] h-[25px] sm:w-[26px] sm:h-[26px] rounded-full border-2 border-white overflow-hidden bg-neutral-200 shadow-2xs">
                  <Image src="/avatars/client-2.jpg" alt="Cliente 99Freelas" fill sizes="30px" className="object-cover" />
                </div>
                <div className="relative w-[25px] h-[25px] sm:w-[26px] sm:h-[26px] rounded-full border-2 border-white overflow-hidden bg-neutral-200 shadow-2xs">
                  <Image src="/avatars/client-3.jpg" alt="Cliente 99Freelas" fill sizes="30px" className="object-cover" />
                </div>
                <div className="relative w-[25px] h-[25px] sm:w-[26px] sm:h-[26px] rounded-full border-2 border-white overflow-hidden bg-neutral-200 shadow-2xs">
                  <Image src="/avatars/client-4.jpg" alt="Cliente 99Freelas" fill sizes="30px" className="object-cover" />
                </div>
                {/* Círculo com o número total de avaliações: 85 */}
                <a
                  href="https://www.99freelas.com.br/user/anxis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[25px] h-[25px] sm:w-[26px] sm:h-[26px] rounded-full border-2 border-white bg-neutral-900 text-white text-[9px] sm:text-[9.5px] font-bold font-mono flex items-center justify-center shadow-2xs hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Ver 85 avaliações no 99Freelas"
                >
                  <NumberTicker value={85} duration={1200} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Métricas Sutis Logo Abaixo */}
        <div className="mt-6 w-full max-w-lg border-t border-neutral-200/70 pt-5">
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {/* Bloco: Projetos Entregues */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-neutral-100/90 border border-neutral-200/80 flex items-center justify-center text-neutral-800 shrink-0">
                <FolderGit2 size={13} className="text-neutral-700" />
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-1">
                  <span className="font-serif-editorial text-[17px] text-neutral-950 font-normal leading-none">
                    <NumberTicker value={100} prefix="+" duration={1400} />
                  </span>
                  <span className="text-xs font-medium text-neutral-800">
                    Projetos entregues
                  </span>
                </div>
                <p className="mt-1 text-balance text-[11px] text-neutral-500">
                  Landing pages, plataformas & sistemas
                </p>
              </div>
            </div>

            {/* Bloco: Anos de Experiência */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-neutral-100/90 border border-neutral-200/80 flex items-center justify-center text-neutral-800 shrink-0">
                <Clock size={13} className="text-neutral-700" />
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-1">
                  <span className="font-serif-editorial text-[17px] text-neutral-950 font-normal leading-none">
                    <NumberTicker value={4} prefix="+" duration={1000} />
                  </span>
                  <span className="text-xs font-medium text-neutral-800">
                    Anos de experiência
                  </span>
                </div>
                <p className="mt-1 text-balance text-[11px] text-neutral-500">
                  Projetando e codificando interfaces
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
