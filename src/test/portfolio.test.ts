import { describe, expect, it } from 'vitest';
import { filterProjects, inquirySchema, projects, otherWorks, studio, folderMockups } from '@/lib/portfolio';
describe('Portfolio filters',()=>{
 it('shows all samples without a category',()=>expect(filterProjects()).toHaveLength(2));
 it('only returns projects in the selected category',()=>expect(filterProjects('Digital & editorial').map(p=>p.slug)).toEqual(['grupo-mad']));
 it('falls back to all samples for unknown categories',()=>expect(filterProjects('not-a-category')).toHaveLength(2));
});
describe('Real portfolio curation',()=>{
 it('publishes Grupo Mad and GastroView as the main cases',()=>expect(projects.map(p=>p.slug)).toEqual(['grupo-mad','gastroview']));
 it('keeps five sub-brands inside the main case rather than standalone cases',()=>expect(projects[0]?.brands.map(b=>b.name)).toEqual(['Mad Brew','Mad Spritz','Mad Garden','Mad Poke','Mad Smash']));
 it('uses real imagery for every sub-brand',()=>{expect(projects[0]?.image).toBe('/images/grupo-mad/mad-brew-capa.webp');expect(projects[0]?.brands.map(b=>b.image)).toEqual(['/images/grupo-mad/mad-brew-01.webp','/images/grupo-mad/mad-spritz-kit.webp','/images/grupo-mad/mad-garden.webp','/images/grupo-mad/mad-poke-kit.webp','/images/grupo-mad/mad-smash.webp']);});
 it('integrates the original folder mockups from the archive',()=>expect(folderMockups.map(m=>m.src)).toEqual(['/images/grupo-mad/folder-mockup-2.webp']));
 it('returns no case in a category outside the confirmed curation',()=>expect(filterProjects('Projetos autorais')).toEqual([]));
 it('links every complementary work to its individual Behance project',()=>{
  expect(studio.behance).toBe('https://www.behance.net/carlosoliveira85');
  expect(otherWorks).toHaveLength(7);
  expect(otherWorks.every(w=>w.url.startsWith('https://www.behance.net/gallery/'))).toBe(true);expect(new Set(otherWorks.map(w=>w.url)).size).toBe(7);
 });
});
const valid={name:'Carlos Oliveira',email:'carlos@example.com',company:'',service:'Identidade visual',budget:'',timeline:'',message:'Gostaria de conversar sobre uma nova identidade visual.'};
describe('Prototype inquiry validation',()=>{
 it('requires a valid email',()=>expect(inquirySchema.safeParse({...valid,email:'invalid'}).success).toBe(false));
 it('requires a name',()=>expect(inquirySchema.safeParse({...valid,name:' '}).success).toBe(false));
 it('requires a service interest',()=>expect(inquirySchema.safeParse({...valid,service:''}).success).toBe(false));
 it('requires enough message context',()=>expect(inquirySchema.safeParse({...valid,message:'Oi'}).success).toBe(false));
 it('accepts the inquiry without optional details',()=>expect(inquirySchema.safeParse(valid).success).toBe(true));
 it('rejects an oversized message',()=>expect(inquirySchema.safeParse({...valid,message:'a'.repeat(2001)}).success).toBe(false));
});
