import { describe, expect, it } from 'vitest';
import { filterProjects, inquirySchema } from '@/lib/portfolio';
describe('Portfolio filters',()=>{
 it('shows all samples without a category',()=>expect(filterProjects()).toHaveLength(3));
 it('only returns projects in the selected category',()=>expect(filterProjects('Digital & editorial').map(p=>p.slug)).toEqual(['materia']));
 it('falls back to all samples for unknown categories',()=>expect(filterProjects('not-a-category')).toHaveLength(3));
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
