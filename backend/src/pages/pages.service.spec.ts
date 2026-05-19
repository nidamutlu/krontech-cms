import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PagesService } from './pages.service';
import { Page } from './page.entity';
import { PageVersion } from './page-version.entity';
import { CacheService } from '../cache/cache.service';
import { AuditService } from '../audit/audit.service';

describe('PagesService', () => {
  let service: PagesService;
  let pageRow: Page;
  const versionStore: PageVersion[] = [];

  const pageRepo = {
    findOne: jest.fn(async () => pageRow),
    merge: (a: Page, b: Partial<Page>) => Object.assign({}, a, b),
    save: jest.fn(async (v: Page) => {
      pageRow = v;
      return v;
    }),
    find: jest.fn(async () => [] as Page[]),
  };
  const versionRepo = {
    create: (v: Partial<PageVersion>) => v as PageVersion,
    save: jest.fn(async (v: PageVersion) => {
      versionStore.push(v);
      return v;
    }),
    find: jest.fn(async () => versionStore),
    findOne: jest.fn(async () => null as PageVersion | null),
  };
  const cacheMock = { invalidate: jest.fn(async () => undefined) };
  const auditMock = { record: jest.fn(async () => undefined) };

  beforeEach(async () => {
    versionStore.length = 0;
    pageRow = {
      id: 'p1',
      slug: 'about-us',
      translations: { en: { title: 'About', blocks: [] } },
      seo: {},
      status: 'draft',
      publishedAt: null,
      scheduledAt: null,
      version: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PagesService,
        { provide: getRepositoryToken(Page), useValue: pageRepo },
        { provide: getRepositoryToken(PageVersion), useValue: versionRepo },
        { provide: CacheService, useValue: cacheMock },
        { provide: AuditService, useValue: auditMock },
      ],
    }).compile();
    service = module.get(PagesService);
  });

  it('sets publishedAt only on the draft -> published transition', async () => {
    const result = await service.update('p1', { status: 'published' }, 'a@b.c');
    expect(result.status).toBe('published');
    expect(result.publishedAt).toBeInstanceOf(Date);
  });

  it('does NOT reset publishedAt when updating an already-published page', async () => {
    pageRow.status = 'published';
    const original = new Date('2025-01-01');
    pageRow.publishedAt = original;
    const result = await service.update(
      'p1',
      { translations: { en: { title: 'Edited', blocks: [] } } },
      'a@b.c',
    );
    expect(result.publishedAt).toEqual(original);
  });

  it('increments version and snapshots on every update', async () => {
    await service.update('p1', { slug: 'about-us' }, 'a@b.c');
    expect(pageRow.version).toBe(2);
    expect(versionStore.length).toBe(1);
  });

  it('scheduled worker promotes due drafts and invalidates cache', async () => {
    const due: Page = {
      ...pageRow,
      status: 'draft',
      scheduledAt: new Date(Date.now() - 1000),
    };
    pageRepo.find.mockResolvedValueOnce([due]);
    await service.runScheduledPublishing();
    expect(due.status).toBe('published');
    expect(cacheMock.invalidate).toHaveBeenCalledWith('pages:*');
  });

  it('restoreVersion writes the old snapshot forward as a new version', async () => {
    const snap = {
      id: 'v-old',
      pageId: 'p1',
      version: 1,
      translations: { en: { title: 'Original', blocks: [] } },
      seo: {},
      editedBy: 'a@b.c',
      createdAt: new Date(),
    } as PageVersion;
    versionRepo.findOne = jest.fn(async () => snap);
    pageRow.version = 5;
    const result = await service.restoreVersion('p1', 'v-old', 'a@b.c');
    expect(result.version).toBe(6);
    expect(result.translations).toEqual(snap.translations);
    expect(cacheMock.invalidate).toHaveBeenCalledWith('pages:*');
    expect(auditMock.record).toHaveBeenCalled();
  });
});
