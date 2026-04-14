import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { Column } from '../src/models/Column.js';
import { createTestUser, getAuthToken, createTestColumn } from './helpers.js';
import './setup.js';

const app = createApp();

describe('Columns Routes', () => {
  let authToken: string;

  beforeEach(async () => {
    const user = await createTestUser(`user-${Date.now()}@example.com`);
    authToken = getAuthToken(user);
  });

  describe('GET /api/columns', () => {

    it('retourne un tableau vide quand il n y a aucune colonne', async () => {
      const response = await request(app)
        .get('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      expect(response.body).toHaveProperty('message', 'Columns retrieved successfully');
      expect(response.body.data).toEqual([]);
    });

    it('retourne toutes les colonnes triees par position', async () => {
      await createTestColumn('A faire', 0);
      await createTestColumn('En cours', 1);
      const response = await request(app)
        .get('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.data[0]).toHaveProperty('name', 'A faire');
      expect(response.body.data[1]).toHaveProperty('name', 'En cours');
    });

    it('retourne 401 sans token', async () => {
      await request(app).get('/api/columns').expect(401);
    });

  });

  describe('POST /api/columns', () => {

    it('cree une nouvelle colonne avec succes', async () => {
      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'Termine' })
        .expect(201);
      expect(response.body).toHaveProperty('message', 'Column created successfully');
      expect(response.body.data).toHaveProperty('name', 'Termine');
      expect(response.body.data).toHaveProperty('_id');
    });

    it('insere reellement la colonne en base de donnees', async () => {
      await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'Controle qualite' })
        .expect(201);
      const colInDb = await Column.findOne({ name: 'Controle qualite' });
      expect(colInDb).not.toBeNull();
    });

    it('assigne automatiquement la position suivante', async () => {
      await createTestColumn('Premiere', 0);
      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'Deuxieme' })
        .expect(201);
      expect(response.body.data).toHaveProperty('position', 1);
    });

    it('retourne 400 si le nom est manquant', async () => {
      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .send({})
        .expect(400);
      expect(response.body).toHaveProperty('error');
    });

    it('retourne 401 sans token', async () => {
      await request(app)
        .post('/api/columns')
        .send({ name: 'Sans auth' })
        .expect(401);
    });

  });

});
