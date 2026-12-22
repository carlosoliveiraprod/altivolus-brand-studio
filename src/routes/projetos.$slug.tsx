import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { projects, pageHead } from '@/lib/portfolio';
import { Eyebrow, ContactCTA, ProjectVisual, BehanceCTA } from '@/components/studio';
export const Route = createFileRoute('/projetos/$slug')({
 loader: ({params}) => { const project = projects.find(p=>p.slug===params.slug); if(!project) throw notFound(); return project; },
 head: ({loaderData}) => pageHead(loaderData?.title ?? 'Projeto não encontrado', loaderData ? `${loaderData.title}: expressão de marca e consistência de comunicação em um ecossistema gastronômico. Curadoria inicial, com imagens do acervo a integrar.` : 'Projeto não encontrado no portfólio ALTIVOLUS.', loaderData ? `/projetos/${loaderData.slug}` : '/projetos'),
 notFoundComponent: () => <section className="page-intro"><h1>Projeto não encontrado.</h1><Link to="/projetos" className="text-link">Voltar aos projetos <ArrowLeft/></Link></section>,
 errorComponent: () => <section className="page-intro"><h1>Não foi possível abrir este case.</h1><Link to="/projetos">Voltar aos projetos</Link></section>, component: Case,
});
function Case() { const p=Route.useLoaderData(); return <>
 <section className="case-intro section"><Link to="/projetos" className="text-link"><ArrowLeft size={16}/> Todos os projetos</Link><Eyebrow>CASE REAL · CURADORIA INICIAL</Eyebrow><h1>{p.title}</h1><div className="case-subtitle"><p>{p.subtitle}</p><span>{p.categories.join(' / ')}</span></div></section>
 <div className={`case-cover ${p.theme}`}><ProjectVisual image={p.image} title={p.title} priority/></div>
 <section className="case-details section"><aside><Eyebrow>RECORTE DO PROJETO</Eyebrow><dl><dt>Contexto</dt><dd>Grupo gastronômico com portfólio de sub-marcas</dd><dt>Foco desta curadoria</dt><dd>Expressão de marca, sistema de comunicação e consistência entre marcas</dd><dt>Base documental</dt><dd>Mockup de folder, assets, logos e kits de marca informados pelo fundador</dd><dt>Imagens</dt><dd>Arquivos do acervo ainda não integrados</dd></dl></aside><div>
 {[
  {title:'O desafio',copy:p.challenge},
  {title:'Contexto',copy:'O Grupo Mad reúne propostas gastronômicas distintas. Esta apresentação se concentra nas aplicações de comunicação informadas pelo fundador. O planejamento interno não é reproduzido, nem utilizado para divulgar informações operacionais ou comerciais.'},
  {title:'Leitura do sistema',copy:p.insight},
  {title:'Expressão & consistência',copy:p.concept},
 ].map((s,i)=><div className="case-block" key={s.title}><span>0{i+1}</span><h2>{s.title}</h2><p>{s.copy}</p></div>)}
 <div className="case-block"><span>05</span><h2>Materiais identificados no acervo</h2><p>Relação informada pelo fundador, sem ampliar o escopo ou atribuir autoria de cada peça além do que foi documentado. A integração e a conferência visual dos arquivos estão pendentes.</p><ul>{p.deliverables.map(d=><li key={d}>{d}</li>)}</ul></div>
 <div className="case-block"><span>06</span><h2>Limites desta apresentação</h2><p>Este case não afirma rebranding completo, criação de todas as identidades ou estratégia corporativa integral. Não são apresentados métricas, resultados comerciais ou depoimentos sem documentação. Mad Smash é tratado como parte do ecossistema presente no folder, não como case independente.</p></div>
 </div></section>
 <section className="brand-gallery section" aria-label="Submarcas do Grupo Mad"><div className="section-heading"><div><Eyebrow>UM ECOSSISTEMA, DIFERENTES EXPRESSÕES</Eyebrow><h2>Marcas & <em>aplicações.</em></h2></div></div><p className="sample-notice"><span>IMAGENS DO ACERVO A INTEGRAR</span>Estes blocos organizam a futura galeria. Nenhum logo, mockup ou aplicação foi recriado. Os espaços neutros abaixo são temporários.</p><div className="brand-grid">{p.brands.map(brand=><article key={brand.name}><div className="brand-visual"><ProjectVisual image={brand.image} title={brand.name}/></div><h3>{brand.name}</h3><p>{brand.evidence}</p></article>)}</div></section>
 <section className="next-project section"><Eyebrow>MAIS DO REPERTÓRIO</Eyebrow><h2>Comunicação em outros contextos.</h2><div className="portfolio-complement"><BehanceCTA/></div></section><ContactCTA/>
 </>; }
