import test from 'node:test'; import assert from 'node:assert/strict'; import { z } from 'zod';
const schema=z.object({name:z.string().trim().min(2).max(120),email:z.string().email(),status:z.enum(['lead','active','inactive'])});
test('client input accepts valid values and trims name',()=>{const r=schema.parse({name:'  Ada  ',email:'ada@example.test',status:'lead'});assert.equal(r.name,'Ada');});
test('client input rejects invalid email and status',()=>{assert.equal(schema.safeParse({name:'A',email:'bad',status:'unknown'}).success,false);});
