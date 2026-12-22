import { describe, expect, it } from 'vitest';
import { filterProjects, inquirySchema, projects, otherWorks, studio } from '@/lib/portfolio';
describe('Portfolio filters',()=>{
 it('shows all samples without a category',()=>expect(filterProjects()).toHaveLength(1));
 it('only returns projects in the selected category',()=>expect(filterProjects('Digital & editorial').map(p=>p.slug)).toEqual(['grupo-mad']));
 it('falls back to all samples for unknown categories',()=>expect(filterProjects('not-a-category')).toHaveLength(1));
});
describe('Real portfolio curation',()=>{
 it('publishes only Grupo Mad as the main case',()=>expect(projects.map(p=>p.slug)).toEqual(['grupo-mad']));
 it('keeps four sub-brands inside the main case rather than standalone cases',()=>expect(projects[0]?.brands.map(b=>b.name)).toEqual(['Mad Brew','Mad Spritz','Mad Garden','Mad Poke']));
 it('does not reuse fictional compositions as real project imagery',()=>expect(projects.every(p=>!p.image && p.brands.every(b=>!b.image))).toBe(true));
 it('returns no case in a category outside the confirmed curation',()=>expect(filterProjects('Projetos autorais')).toEqual([]));
 it('links every complementary work only to the confirmed profile',()=>{
  expect(studio.behance).toBe('https://www.behance.net/carlosoliveira85');
  expect(otherWorks).toHaveLength(7);
  expect(otherWorks.every(w=>w.url==='https://www.behance.net/carlosoliveira85')).toBe(true);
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
