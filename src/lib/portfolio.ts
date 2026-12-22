import orbital from '@/assets/orbital.asset.json';
import editorial from '@/assets/editorial.asset.json';
import green from '@/assets/green.asset.json';
import { z } from 'zod';

export const artwork = { orbital: orbital.url, editorial: editorial.url, green: green.url };
export const categories = ['Identidade visual', 'Estratégia de marca', 'Direção de arte', 'Campanhas & conteúdo', 'Digital & editorial', 'Projetos autorais'];
export type BrandApplication = { name: string; evidence: string; image?: string };
export type Project = { slug: string; title: string; subtitle: string; categories: string[]; image?: string; theme: string; challenge: string; insight: string; concept: string; deliverables: string[]; brands: BrandApplication[] };
export const projects: Project[] = [
 {
  slug: 'grupo-mad', title: 'Grupo Mad', subtitle: 'Diferentes marcas. Uma comunicação em conjunto.',
  categories: ['Campanhas & conteúdo', 'Digital & editorial'], theme: 'mad',
  challenge: 'Apresentar um grupo gastronômico com diferentes propostas de marca, mantendo clareza na leitura do conjunto e espaço para a expressão de cada uma.',
  insight: 'O folder reúne Mad Brew Tap & Steak House, Mad Sushi, Mad Garden, Mad Spritz, Mad Poke e Mad Smash. Essa aplicação permite abordar o projeto pela relação entre marcas e pela consistência da comunicação, sem atribuir a ele um rebranding completo.',
  concept: 'Um ecossistema de marcas visto pela sua expressão: a comunicação apresenta as diferentes propostas do grupo em uma mesma aplicação. O recorte desta curadoria é o sistema de comunicação, não uma estratégia corporativa integral.',
  deliverables: ['Mockup de folder do Grupo Mad com aplicações das sub-marcas', 'Conjunto de assets e logos de Mad Brew', 'Assets 2x e kits de marca em PDF de Mad Spritz e Mad Poke', 'Logo original em AI e PDF de Mad Garden'],
  brands: [
   { name: 'Mad Brew', evidence: 'Conjunto de assets e logos informado no acervo. Trabalho de social media também listado no perfil Behance.' },
   { name: 'Mad Spritz', evidence: 'Assets 2x e kit de marca em PDF informados no acervo.' },
   { name: 'Mad Garden', evidence: 'Logo original em AI e PDF informado no acervo.' },
   { name: 'Mad Poke', evidence: 'Assets 2x e kit de marca em PDF informados no acervo.' },
  ],
 },
];
export function filterProjects(category?: string) { return !category || !categories.includes(category) ? projects : projects.filter(p => p.categories.includes(category)); }
export const studio = { availability: '', email: '', whatsapp: '', linkedin: '', instagram: '', cvUrl: '', behance: 'https://www.behance.net/carlosoliveira85' };
export const otherWorks = [
 'Social Media | Cervejaria Mad Brew', 'Portfólio - Comunicação Digital', 'Social Media para Dentista',
 'Social Media para Boutique de Carnes', 'Social Media para colégio', 'Social media para pizzaria', 'Social media para psicólogo',
].map(title => ({ title, url: studio.behance }));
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
