import orbital from '@/assets/orbital.asset.json';
import editorial from '@/assets/editorial.asset.json';
import green from '@/assets/green.asset.json';
import { z } from 'zod';

export const artwork = { orbital: orbital.url, editorial: editorial.url, green: green.url };
export const categories = ['Identidade visual', 'Estratégia de marca', 'Direção de arte', 'Campanhas & conteúdo', 'Digital & editorial', 'Projetos autorais'];
export type Project = { slug: string; title: string; subtitle: string; categories: string[]; image: string; theme: string; challenge: string; insight: string; concept: string; deliverables: string[] };
export const projects: Project[] = [
 { slug: 'materia', title: 'Matéria', subtitle: 'O essencial ganha forma.', categories: ['Identidade visual', 'Estratégia de marca', 'Digital & editorial'], image: artwork.editorial, theme: 'paper', challenge: 'Explorar como uma marca cultural pode expressar profundidade sem perder a clareza.', insight: 'Neste cenário fictício, o valor está no encontro entre conteúdo, materialidade e uma voz acessível.', concept: 'Uma identidade construída a partir do contraste: presença tipográfica, formas elementares e espaço para respirar.', deliverables: ['Conceito de posicionamento', 'Sistema de identidade visual', 'Diretrizes de tipografia e cor', 'Aplicações editoriais e impressas'] },
 { slug: 'vertice', title: 'Vértice', subtitle: 'Novos pontos de encontro.', categories: ['Direção de arte', 'Campanhas & conteúdo', 'Projetos autorais'], image: artwork.green, theme: 'green', challenge: 'Investigar uma linguagem visual para ideias que não cabem em uma única perspectiva.', insight: 'Geometria e transparência permitem comunicar relações, movimento e possibilidades sem recorrer a imagens literais.', concept: 'O ponto em que luz, forma e perspectiva se encontram. Um estudo de direção de arte com objetos abstratos.', deliverables: ['Conceito criativo', 'Direção de arte', 'Composições de campanha', 'Sistema de imagens'] },
 { slug: 'orbita', title: 'Órbita', subtitle: 'Uma ideia. Múltiplas conexões.', categories: ['Estratégia de marca', 'Identidade visual', 'Projetos autorais'], image: artwork.orbital, theme: 'orbit', challenge: 'Traduzir uma ideia de conexão em uma expressão visual coerente e reconhecível.', insight: 'A repetição de um princípio simples pode gerar um sistema rico, em vez de uma coleção de peças isoladas.', concept: 'Curvas interligadas formam uma estrutura aberta: precisão com espaço para novas interpretações.', deliverables: ['Narrativa conceitual', 'Exploração simbólica', 'Sistema visual experimental', 'Estudos de aplicação'] },
];
export function filterProjects(category?: string) { return !category || !categories.includes(category) ? projects : projects.filter(p => p.categories.includes(category)); }
export const studio = { availability: '', email: '', whatsapp: '', linkedin: '', instagram: '', cvUrl: '' };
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
