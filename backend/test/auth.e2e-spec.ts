import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request, { Response } from 'supertest';
import { AppModule } from '../src/app.module';

describe('Auth & Public API (e2e)', () => {
    let app: INestApplication;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        app.setGlobalPrefix('api', { exclude: ['health'] });
        app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
        await app.init();
    }, 60000);

    afterAll(async () => {
        await app.close();
    });

    it('GET /health returns ok', () => {
        return request(app.getHttpServer())
            .get('/health')
            .expect(200)
            .expect((res: Response) => {
                expect(res.body.status).toBe('ok');
            });
    });

    it('POST /api/auth/login rejects bad credentials', () => {
        return request(app.getHttpServer())
            .post('/api/auth/login')
            .send({ email: 'admin@krontech.local', password: 'wrong-password' })
            .expect(401);
    });

    it('POST /api/auth/login succeeds and returns a token', async () => {
        const res = await request(app.getHttpServer())
            .post('/api/auth/login')
            .send({
                email: process.env.ADMIN_EMAIL ?? 'admin@krontech.local',
                password: process.env.ADMIN_PASSWORD ?? 'Admin123!',
            })
            .expect(200);
        expect(res.body.access_token).toBeDefined();
        expect(res.body.user.role).toBe('admin');
    });

    it('GET /api/products returns published products without auth', () => {
        return request(app.getHttpServer())
            .get('/api/products')
            .expect(200)
            .expect((res: Response) => {
                expect(Array.isArray(res.body)).toBe(true);
            });
    });

    it('POST /api/forms/submit accepts a valid contact form', () => {
        return request(app.getHttpServer())
            .post('/api/forms/submit')
            .send({
                formType: 'contact',
                name: 'Test User',
                email: 'test@example.com',
                message: 'Hello',
                kvkkConsent: true,
                locale: 'en',
            })
            .expect(201)
            .expect((res: Response) => {
                expect(res.body.ok).toBe(true);
            });
    });

    it('POST /api/forms/submit rejects without KVKK consent', () => {
        return request(app.getHttpServer())
            .post('/api/forms/submit')
            .send({
                formType: 'contact',
                name: 'Test User',
                email: 'test@example.com',
                message: 'Hello',
                kvkkConsent: false,
                locale: 'en',
            })
            .expect(400);
    });
});