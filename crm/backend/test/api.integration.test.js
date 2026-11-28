import test from 'node:test'; import assert from 'node:assert/strict'; import request from 'supertest'; import { app } from '../src/app.js';
// Интеграционный контракт-тест маршрутов без БД: проверяет публичные ответы и защиту границ.
test('health endpoint responds',async()=>{const r=await request(app).get('/api/health');assert.equal(r.status,200);assert.equal(r.body.status,'ok');});
test('protected client route denies anonymous request',async()=>{const r=await request(app).get('/api/clients');assert.equal(r.status,401);});
test('login validates input before database access',async()=>{const r=await request(app).post('/api/auth/login').send({email:'wrong',password:'short'});assert.equal(r.status,400);});
