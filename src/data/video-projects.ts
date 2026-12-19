export const videoCategorySlug = "videos";
export const comparisonDuration = 10;

type CreditLink = { label: string; href: string };

export type VideoProject = {
  slug: string;
  title: string;
  description: string;
  beforeHasAudio: boolean;
  creditText: string;
  sources: CreditLink[];
  licenses: CreditLink[];
};

const pexelsLicense = { label: "Licença Pexels", href: "https://www.pexels.com/license/" };
const mixkitMusicLicense = { label: "Mixkit Stock Music Free License", href: "https://mixkit.co/license/" };

export const videoProjects: VideoProject[] = [
  {
    slug: "auren",
    title: "AUREN Nº 01",
    description: "Estudo para uma marca fictícia de perfume. O Antes reúne planos originais de acervo sem trilha, com cortes e ajustes de velocidade já alinhados ao Depois para facilitar a comparação. O depois combina montagem, cor, tipografia e trilha de piano.",
    beforeHasAudio: false,
    creditText: "Edição conceitual independente, sem associação comercial com os participantes das filmagens. Adaptação com cortes, reenquadramento, mudanças de velocidade, cor e títulos.",
    sources: [
      { label: "MART PRODUCTION · Mulher e frasco de perfume", href: "https://www.pexels.com/video/a-beautiful-woman-touching-a-perfume-bottle-8453909/" },
      { label: "MART PRODUCTION · Frasco em primeiro plano", href: "https://www.pexels.com/video/a-bottle-of-perfume-in-front-of-a-beautiful-woman-8447650/" },
      { label: "kaboompics · Pétalas de rosa", href: "https://www.pexels.com/video/falling-rose-petals-7320752/" },
      { label: "MART PRODUCTION · Vídeo do frasco", href: "https://www.pexels.com/video/video-of-a-perfume-bottle-8447672/" },
      { label: "MART PRODUCTION · Perfume no pulso", href: "https://www.pexels.com/video/person-spraying-perfume-on-wrist-8447665/" },
      { label: "MART PRODUCTION · Perfume diante da modelo", href: "https://www.pexels.com/video/a-bottle-of-perfume-in-front-of-a-woman-8447361/" },
      { label: "Piano Reflections · Ahjay Stelino, Mixkit", href: "https://mixkit.co/free-stock-music/piano/" },
    ],
    licenses: [pexelsLicense, mixkitMusicLicense],
  },
  {
    slug: "primeiro-time",
    title: "O primeiro time",
    description: "Reedição independente de uma entrevista em que Renato Freitas fala sobre as primeiras decisões de quem abre uma empresa.",
    beforeHasAudio: true,
    creditText: "Trecho de “Entrevista com RENATO FREITAS, fundador da 99”, de TVSIMI - INOVAÇÃO, publicado em 20 de março de 2018. Adaptação com seleção de falas, cortes, reenquadramento vertical, aproximações, imagens de apoio da mesma matéria, tratamento de som, tipografia, legendas e capa. Sem vínculo comercial ou endosso de Renato Freitas, da 99 ou da TVSIMI.",
    sources: [
      { label: "Assistir à entrevista no Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Entrevista_com_RENATO_FREITAS,_fundador_da_99.webm" },
      { label: "Referência original · TVSIMI - INOVAÇÃO (vídeo privado no YouTube)", href: "https://www.youtube.com/watch?v=c1f1-V8iygs" },
    ],
    licenses: [{ label: "Creative Commons Atribuição 3.0 Unported (CC BY 3.0)", href: "https://creativecommons.org/licenses/by/3.0/" }],
  },
  {
    slug: "soniq",
    title: "SONIQ",
    description: "Estudo para uma marca fictícia de fones. O Antes reúne planos originais de acervo sem trilha, com cortes e ajustes de velocidade já alinhados ao Depois para facilitar a comparação. O depois alterna coreografia, detalhes dos fones e tipografia animada ao ritmo da trilha.",
    beforeHasAudio: false,
    creditText: "Edição conceitual independente, sem associação comercial com os participantes das filmagens. Adaptação com cortes, reenquadramento, mudanças de velocidade, cor e títulos. Os fones aparecem como uma coleção de modelos.",
    sources: [
      { label: "Mixkit · Dança em fundo vermelho", href: "https://mixkit.co/free-stock-video/man-dancing-hip-hop-on-a-red-background-51760/" },
      { label: "Mixkit · Dança com luzes", href: "https://mixkit.co/free-stock-video/hip-hop-style-man-dancing-with-party-lights-51772/" },
      { label: "Mixkit · Dança com fones", href: "https://mixkit.co/free-stock-video/man-with-headphones-dancing-hip-hop-style-51765/" },
      { label: "Pavel Danilyuk · Fones em mãos, Pexels", href: "https://www.pexels.com/video/person-holding-headphones-8005701/" },
      { label: "Gimme that Groove! · Michael Ramir C., Mixkit", href: "https://mixkit.co/free-stock-music/funk/" },
    ],
    licenses: [pexelsLicense, { label: "Mixkit Stock Video Free License", href: "https://mixkit.co/license/" }, mixkitMusicLicense],
  },
];
