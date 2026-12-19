export const videoCategorySlug = "videos";
export const comparisonDuration = 10;

type CreditLink = { label: string; href: string };

export type VideoProject = {
  slug: string;
  title: string;
  description: string;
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
    description: "Cor, tipografia e trilha de piano.",
    creditText: "Estudo para uma marca fictícia de perfume. O Antes usa planos de acervo sem trilha, com cortes e velocidade alinhados ao Depois. Edição conceitual independente, sem associação comercial com os participantes das filmagens. Adaptação com cortes, reenquadramento, mudanças de velocidade, cor e títulos.",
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
    description: "Cortes e legendas para destacar a fala.",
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
    description: "Coreografia e cortes no ritmo da trilha.",
    creditText: "Estudo para uma marca fictícia de fones. O Antes usa planos de acervo sem trilha, com cortes e velocidade alinhados ao Depois. Edição conceitual independente, sem associação comercial com os participantes das filmagens. Adaptação com cortes, reenquadramento, mudanças de velocidade, cor e títulos. Os fones aparecem como uma coleção de modelos.",
    sources: [
      { label: "Mixkit · Dança em fundo vermelho", href: "https://mixkit.co/free-stock-video/man-dancing-hip-hop-on-a-red-background-51760/" },
      { label: "Mixkit · Dança com luzes", href: "https://mixkit.co/free-stock-video/hip-hop-style-man-dancing-with-party-lights-51772/" },
      { label: "Mixkit · Dança com fones", href: "https://mixkit.co/free-stock-video/man-with-headphones-dancing-hip-hop-style-51765/" },
      { label: "Pavel Danilyuk · Fones em mãos, Pexels", href: "https://www.pexels.com/video/person-holding-headphones-8005701/" },
      { label: "Gimme that Groove! · Michael Ramir C., Mixkit", href: "https://mixkit.co/free-stock-music/funk/" },
    ],
    licenses: [pexelsLicense, { label: "Mixkit Stock Video Free License", href: "https://mixkit.co/license/" }, mixkitMusicLicense],
  },
  {
    slug: "no-ponto",
    title: "No ponto",
    description: "Da massa à fatia, cortes no ritmo do piano.",
    creditText: "Estudo independente de edição, sem cliente, patrocínio ou endosso. Antes e Depois usam os mesmos cortes e ajustes de velocidade para comparar o acabamento. Imagens e efeitos de cozinha do Mixkit. Música de J. S. Bach, Variação 1 das Variações Goldberg, ao piano por Kimiko Ishizaka, Open Goldberg Variations (CC0). Trecho com ajuste de nível e fade de saída.",
    sources: [
      { label: "Mixkit 42467 · Hands of a baker kneading a dough", href: "https://mixkit.co/free-stock-video/hands-of-a-baker-kneading-a-dough-42467/" },
      { label: "Mixkit 42469 · Chef shaping a pizza", href: "https://mixkit.co/free-stock-video/chef-shaping-a-pizza-42469/" },
      { label: "Mixkit 42473 · Putting sauce on pizza dough", href: "https://mixkit.co/free-stock-video/putting-sauce-on-pizza-dough-42473/" },
      { label: "Mixkit 42475 · Spreading cheese on a pizza", href: "https://mixkit.co/free-stock-video/spreading-cheese-on-a-pizza-42475/" },
      { label: "Mixkit 42477 · Putting pepperoni on a pizza", href: "https://mixkit.co/free-stock-video/putting-pepperoni-on-a-pizza-42477/" },
      { label: "Mixkit 42480 · Chef puts the pizza in the oven", href: "https://mixkit.co/free-stock-video/chef-puts-the-pizza-in-the-oven-42480/" },
      { label: "Mixkit 42487 · Pizza while someone takes a slice", href: "https://mixkit.co/free-stock-video/pizza-while-someone-takes-a-slice-42487/" },
      { label: "Mixkit 134 · Chopping food on the table", href: "https://mixkit.co/free-sound-effects/kitchen/" },
      { label: "Mixkit 1798 · Bowl handling", href: "https://mixkit.co/free-sound-effects/cooking/" },
      { label: "Mixkit 1838 · Kitchen oven ding", href: "https://mixkit.co/free-sound-effects/cooking/" },
      { label: "Mixkit 2933 · Dish placed in a wood table", href: "https://mixkit.co/free-sound-effects/kitchen/" },
      { label: "J. S. Bach · Variação 1 das Variações Goldberg, Kimiko Ishizaka (Wikimedia Commons)", href: "https://commons.wikimedia.org/wiki/File:Goldberg_Variations_02_Variatio_1_a_1_Clav.ogg" },
    ],
    licenses: [
      { label: "Mixkit Stock Video Free License", href: "https://mixkit.co/license/modal/videoFree/" },
      { label: "Mixkit Sound Effects Free License", href: "https://mixkit.co/license/modal/sfxFree/" },
      { label: "Creative Commons CC0 1.0", href: "https://creativecommons.org/publicdomain/zero/1.0/" },
    ],
  },
  {
    slug: "ultima-volta",
    title: "Última volta",
    description: "Cortes no passo e percussão na pista.",
    creditText: "Estudo independente de edição, sem cliente, patrocínio ou endosso. Antes e Depois usam os mesmos cortes e ajustes de velocidade para comparar o acabamento. Imagens do Mixkit. Música “−Drum Solo”, de Turku, Nomads of the Silk Road, do álbum Alleys of Istanbul, via Free Music Archive e Wikimedia Commons, sob CC BY 4.0. Trecho cortado, com ajuste de nível, fades e sincronização à imagem.",
    sources: [
      { label: "Mixkit 32792 · Woman running fast on a running track", href: "https://mixkit.co/free-stock-video/woman-running-fast-on-a-running-track-32792/" },
      { label: "Mixkit 32799 · Man jogging on a running track on a sunny day", href: "https://mixkit.co/free-stock-video/man-jogging-on-a-running-track-on-a-sunny-day-32799/" },
      { label: "Mixkit 32807 · Woman running above the camera on a running track", href: "https://mixkit.co/free-stock-video/woman-running-above-the-camera-on-a-running-track-32807/" },
      { label: "Mixkit 32808 · Hands holding a smart watch with the stopwatch running", href: "https://mixkit.co/free-stock-video/hands-holding-a-smart-watch-with-the-stopwatch-running-32808/" },
      { label: "Mixkit 32809 · Man runs past ground level shot", href: "https://mixkit.co/free-stock-video/man-runs-past-ground-level-shot-32809/" },
      { label: "−Drum Solo · Turku, Nomads of the Silk Road, Alleys of Istanbul (Wikimedia Commons)", href: "https://commons.wikimedia.org/wiki/File:Turku_Nomads_of_the_Silk_Road_-_09_-_-Drum_Solo.ogg" },
      { label: "−Drum Solo · fonte original no Free Music Archive", href: "https://freemusicarchive.org/music/Turku_Nomads_of_the_Silk_Road/Alleys_of_Istanbul/09_-Drum_Solo" },
    ],
    licenses: [
      { label: "Mixkit Stock Video Free License", href: "https://mixkit.co/license/modal/videoFree/" },
      { label: "Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)", href: "https://creativecommons.org/licenses/by/4.0/" },
    ],
  },
  {
    slug: "entre-espacos",
    title: "Entre espaços",
    description: "Luz e perspectiva do quarto ao terraço.",
    creditText: "Estudo independente de edição, sem cliente, patrocínio ou endosso. Antes e Depois usam os mesmos cortes e ajustes de velocidade para comparar o acabamento. Imagens do Mixkit. Música de J. S. Bach, Ária das Variações Goldberg, ao piano por Kimiko Ishizaka, Open Goldberg Variations (CC0). Trecho editado com ajuste de nível.",
    sources: [
      { label: "Mixkit 4029 · Interior of a room with terrace", href: "https://mixkit.co/free-stock-video/interior-of-a-room-with-terrace-4029/" },
      { label: "Mixkit 4030 · Beautifully decorated hotel room", href: "https://mixkit.co/free-stock-video/beautifully-decorated-hotel-room-4030/" },
      { label: "J. S. Bach · Ária das Variações Goldberg, Kimiko Ishizaka (Wikimedia Commons)", href: "https://commons.wikimedia.org/wiki/File:Goldberg_Variations_01_Aria.ogg" },
    ],
    licenses: [
      { label: "Mixkit Stock Video Free License", href: "https://mixkit.co/license/modal/videoFree/" },
      { label: "Creative Commons CC0 1.0", href: "https://creativecommons.org/publicdomain/zero/1.0/" },
    ],
  },
];
