import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request, { Response } from 'supertest';
import { AppModule } from '../src/app.module';

/**
 * Integration coverage for the assignment-critical SEO / redirect / audit
 * endpoints that the auth e2e suite does not exercise.
 */
describe('SEO, Redirects & Audit (e2e)', () => {
  let app: INestApplication;
  let adminToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api', { exclude: ['health'] });
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();

    const res = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({
        email: process.env.ADMIN_EMAIL ?? 'admin@krontech.local',
        password: process.env.ADMIN_PASSWORD ?? 'Admin123!',
      });
    adminToken = res.body?.access_token ?? '';
  }, 60000);

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/redirects/map is public and returns an object', () => {
    return request(app.getHttpServer())
      .get('/api/redirects/map')
      .expect(200)
      .expect((res: Response) => {
        expect(typeof res.body).toBe('object');
      });
  });

  it('GET /api/redirects requires authentication', () => {
    return request(app.getHttpServer()).get('/api/redirects').expect(401);
  });

  it('GET /api/audit/logs is admin-protected', () => {
    return request(app.getHttpServer()).get('/api/audit/logs').expect(401);
  });

  it('admin can create and then delete a redirect', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/redirects')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        fromPath: '/legacy-e2e-test',
        toPath: '/en/products/kron-pam',
        statusCode: 301,
      })
      .expect(201);
    expect(created.body.fromPath).toBe('/legacy-e2e-test');

    await request(app.getHttpServer())
      .delete(`/api/redirects/${created.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });

  it('rejects an invalid redirect (fromPath must start with /)', () => {
    return request(app.getHttpServer())
      .post('/api/redirects')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ fromPath: 'no-slash', toPath: '/x' })
      .expect(400);
  });

  it('honeypot-filled form submission is silently discarded', () => {
    return request(app.getHttpServer())
      .post('/api/forms/submit')
      .send({
        formType: 'contact',
        name: 'Bot',
        email: 'bot@spam.com',
        kvkkConsent: true,
        website: 'http://spam.example',
      })
      .expect(201)
      .expect((res: Response) => {
        expect(res.body.id).toBe('discarded');
      });
  });
});
