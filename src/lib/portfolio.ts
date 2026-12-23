import { z } from 'zod';

export const categories = ['Identidade visual', 'Estratégia de marca', 'Direção de arte', 'Campanhas & conteúdo', 'Digital & editorial', 'Projetos autorais'];
export type BrandApplication = { name: string; evidence: string; image?: string };
export type Project = { slug: string; title: string; subtitle: string; categories: string[]; image?: string; theme: string; challenge: string; insight: string; concept: string; deliverables: string[]; brands: BrandApplication[] };
export const projects: Project[] = [
 {
  slug: 'grupo-mad', title: 'Grupo Mad', subtitle: 'Diferentes marcas. Uma comunicação em conjunto.',
  categories: ['Campanhas & conteúdo', 'Digital & editorial'], theme: 'mad', image: '/images/grupo-mad/mad-brew-capa.webp',
  challenge: 'Apresentar um grupo gastronômico com diferentes propostas de marca, mantendo clareza na leitura do conjunto e espaço para a expressão de cada uma.',
  insight: 'O folder reúne Mad Brew Tap & Steak House, Mad Sushi, Mad Garden, Mad Spritz, Mad Poke e Mad Smash. Essa aplicação permite abordar o projeto pela relação entre marcas e pela consistência da comunicação, sem atribuir a ele um rebranding completo.',
  concept: 'Um ecossistema de marcas visto pela sua expressão: a comunicação apresenta as diferentes propostas do grupo em uma mesma aplicação. O recorte desta curadoria é o sistema de comunicação, não uma estratégia corporativa integral.',
  deliverables: ['Mockup de folder do Grupo Mad com aplicações das sub-marcas', 'Conjunto de assets e logos de Mad Brew', 'Assets 2x e kits de marca em PDF de Mad Spritz e Mad Poke', 'Logo original em AI e PDF de Mad Garden'],
  brands: [
   { name: 'Mad Brew', evidence: 'Peças de social media da cervejaria publicadas no Behance em 2024, integradas a esta página. Conjunto de assets e logos também informado no acervo.', image: '/images/grupo-mad/mad-brew-01.webp' },
   { name: 'Mad Spritz', evidence: 'Página do kit de marca original da Mad Spritz, integrado a esta página a partir do acervo do fundador. Assets 2x também informados no acervo.', image: '/images/grupo-mad/mad-spritz-kit.webp' },
   { name: 'Mad Garden', evidence: 'Logo em contexto no material de onboarding do Grupo Mad (2024), integrado a esta página. Logo original em AI e PDF também informado no acervo.', image: '/images/grupo-mad/mad-garden.webp' },
   { name: 'Mad Poke', evidence: 'Página do kit de marca original da Mad Poke, integrado a esta página a partir do acervo do fundador. Assets 2x também informados no acervo.', image: '/images/grupo-mad/mad-poke-kit.webp' },
   { name: 'Mad Smash', evidence: 'Logo e aplicação no material de onboarding do Grupo Mad (2024), integrados a esta página a partir do acervo informado.', image: '/images/grupo-mad/mad-smash.webp' },
  ],
 },
 {
  slug: 'gastroview', title: 'GastroView', subtitle: 'Uma assinatura para enxergar por dentro.',
  categories: ['Identidade visual'], theme: 'gastroview', image: '/images/gastroview/gastroview-capa.webp',
  challenge: 'Reconstruir a marca de uma clínica de endoscopia digestiva preservando reconhecimento, com um símbolo capaz de funcionar sozinho, do logotipo à aplicação.',
  insight: 'O G caligráfico carrega a haste do endoscópio e o arco do estômago: o instrumento e o corpo no mesmo traço. A proposta explora quatro rotas cromáticas — turquesa, turquesa azulado, celeste e cobalto — sobre a mesma construção.',
  concept: 'Assinatura manuscrita, símbolo redutível e sistema de versões: positivo, negativo e símbolo isolado. A identidade nasce para ser lida em qualquer escala, sem perder a caligrafia que a torna própria.',
  deliverables: ['Kit de marca com conceito, construção e elementos do símbolo', 'Quatro rotas cromáticas estudadas sobre a mesma assinatura', 'Versões positivo, negativo e símbolo isolado'],
  brands: [
   { name: 'Conceito', evidence: 'Página de conceito do kit de marca original: o G, a haste e as quatro rotas de cor.', image: '/images/gastroview/gastroview-conceito.webp' },
   { name: 'Assinatura', evidence: 'Assinatura completa com descritor Endoscopia Digestiva, em página do kit original.', image: '/images/gastroview/gastroview-assinatura.webp' },
   { name: 'Elementos', evidence: 'Sumário dos elementos da marca no kit original: construção, adereços e logomarca.', image: '/images/gastroview/gastroview-elementos.webp' },
   { name: 'Negativo', evidence: 'Versões em negativo sobre azul, em página do kit original.', image: '/images/gastroview/gastroview-negativo.webp' },
   { name: 'Símbolo', evidence: 'O símbolo isolado em negativo, em página do kit original.', image: '/images/gastroview/gastroview-simbolo.webp' },
  ],
 },
];
export function filterProjects(category?: string) { return !category || !categories.includes(category) ? projects : projects.filter(p => p.categories.includes(category)); }
export const studio = { availability: '', email: '', whatsapp: '', linkedin: '', instagram: '', cvUrl: '', behance: 'https://www.behance.net/carlosoliveira85' };
export const madBrewGallery = [
 { src: '/images/grupo-mad/mad-brew-01.webp', width: 1080, height: 1350, alt: 'Peça de social media da Cervejaria Mad Brew publicada no Behance' },
 { src: '/images/grupo-mad/mad-brew-02.webp', width: 1080, height: 1350, alt: 'Peça de social media da Cervejaria Mad Brew publicada no Behance' },
 { src: '/images/grupo-mad/mad-brew-03.webp', width: 1080, height: 1350, alt: 'Peça de social media da Cervejaria Mad Brew publicada no Behance' },
 { src: '/images/grupo-mad/mad-brew-04.webp', width: 1080, height: 1350, alt: 'Peça de social media da Cervejaria Mad Brew publicada no Behance' },
 { src: '/images/grupo-mad/mad-brew-05.webp', width: 1400, height: 1750, alt: 'Peça de social media da Cervejaria Mad Brew publicada no Behance' },
];
export const folderMockups = [
 { src: '/images/grupo-mad/folder-mockup-2.webp', width: 1600, height: 1200, alt: 'Mockup do folder impresso do Grupo Mad aberto, reunindo as submarcas' },
];
export const otherWorks = [
 { title: 'Social Media | Cervejaria Mad Brew', url: 'https://www.behance.net/gallery/198612095/Social-Media-Cervejaria-Mad-Brew' },
 { title: 'Portfólio - Comunicação Digital', url: 'https://www.behance.net/gallery/169968245/Portfolio-Comunicacao-Digital' },
 { title: 'Social Media para Dentista', url: 'https://www.behance.net/gallery/162305533/Social-Media-para-Dentista' },
 { title: 'Social Media para Boutique de Carnes', url: 'https://www.behance.net/gallery/162305191/Social-Media-para-Boutique-de-Carnes' },
 { title: 'Social Media para colégio', url: 'https://www.behance.net/gallery/162304931/Social-Media-para-colgio' },
 { title: 'Social media para pizzaria', url: 'https://www.behance.net/gallery/162304547/Social-media-para-pizzaria' },
 { title: 'Social media para psicólogo', url: 'https://www.behance.net/gallery/162302661/Social-media-para-psicologo' },
];
export const services = [
 { title: 'Estratégia de marca', description: 'Clareza sobre quem você é, para quem existe e por que importa.', deliverables: 'Diagnóstico, análise de contexto, definição de públicos e plataforma de marca.', fit: 'Para negócios em construção ou em um momento de mudança.' },
 { title: 'Posicionamento & narrativa', description: 'Um lugar próprio no mercado. Uma história que faz sentido.', deliverables: 'Proposta de valor, posicionamento, mensagens-chave e tom de voz.', fit: 'Para marcas que precisam organizar sua mensagem e comunicar valor.' },
 { title: 'Identidade visual', description: 'Estratégia traduzida em uma expressão reconhecível.', deliverables: 'Identidade, tipografia, paleta, linguagem gráfica e guia de uso.', fit: 'Para novas marcas ou identidades que já não representam o negócio.' },
 { title: 'Direção de arte', description: 'Uma visão que conecta conceito, imagem e intenção.', deliverables: 'Conceito criativo, referências, direção visual e orientação de aplicações.', fit: 'Para campanhas, lançamentos e projetos que pedem uma linguagem própria.' },
 { title: 'Sistemas de comunicação', description: 'Consistência não é repetição. É ter um princípio em comum.', deliverables: 'Arquitetura de mensagens, peças-chave e modelos de comunicação.', fit: 'Para equipes que precisam manter coerência em diferentes pontos de contato.' },
 { title: 'Digital & editorial', description: 'Conteúdo e design trabalhando na mesma direção.', deliverables: 'Design de interfaces, apresentações, publicações e materiais digitais.', fit: 'Para transformar conteúdo complexo em experiências claras e úteis.' },
];
export const inquirySchema = z.object({
 name: z.string().trim().min(2, 'Informe seu nome (mínimo de 2 caracteres).').max(100, 'Use até 100 caracteres.'),
 email: z.string().trim().email('Informe um e-mail válido.').max(255),
 company: z.string().trim().max(150, 'Use até 150 caracteres.'),
 service: z.string().refine(v => services.some(s => s.title === v) || v === 'Ainda não sei', 'Escolha um interesse.'),
 budget: z.string().trim().max(100), timeline: z.string().trim().max(100),
 message: z.string().trim().min(20, 'Conte um pouco mais (mínimo de 20 caracteres).').max(2000, 'Use até 2.000 caracteres.'),
});
export function pageHead(title: string, description: string, path: string) {
 return { meta: [{ title: `${title} — ALTIVOLUS` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — ALTIVOLUS` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: path }] };
}
