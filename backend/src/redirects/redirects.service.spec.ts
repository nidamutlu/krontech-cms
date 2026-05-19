import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RedirectsService } from './redirects.service';
import { Redirect } from './redirect.entity';
import { CacheService } from '../cache/cache.service';

describe('RedirectsService', () => {
  let service: RedirectsService;

  const rows: Redirect[] = [
    {
      id: '1',
      fromPath: '/old-pam',
      toPath: '/en/products/kron-pam',
      statusCode: 301,
      active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      fromPath: '/inactive',
      toPath: '/x',
      statusCode: 302,
      active: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const repoMock = {
    find: jest.fn(async (opts?: { where?: { active?: boolean } }) =>
      opts?.where?.active ? rows.filter((r) => r.active) : rows,
    ),
  };
  // Cache passthrough: always execute the producer.
  const cacheMock = {
    wrap: jest.fn(async (_k: string, fn: () => Promise<unknown>) => fn()),
    invalidate: jest.fn(async () => undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RedirectsService,
        { provide: getRepositoryToken(Redirect), useValue: repoMock },
        { provide: CacheService, useValue: cacheMock },
      ],
    }).compile();
    service = module.get(RedirectsService);
  });

  it('builds an active-only redirect map keyed by fromPath', async () => {
    const map = await service.findActiveMap();
    expect(map['/old-pam']).toEqual({
      to: '/en/products/kron-pam',
      code: 301,
    });
    expect(map['/inactive']).toBeUndefined();
  });
});
