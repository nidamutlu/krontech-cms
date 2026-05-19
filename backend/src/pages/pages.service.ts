import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, Repository } from 'typeorm';
import { Interval } from '@nestjs/schedule';
import { Page } from './page.entity';
import { PageVersion } from './page-version.entity';
import { CacheService } from '../cache/cache.service';
import { AuditService } from '../audit/audit.service';
import { CreatePageDto, UpdatePageDto } from './dto/page.dto';

@Injectable()
export class PagesService {
  private readonly logger = new Logger(PagesService.name);

  constructor(
    @InjectRepository(Page) private readonly repo: Repository<Page>,
    @InjectRepository(PageVersion)
    private readonly versions: Repository<PageVersion>,
    private readonly cache: CacheService,
    private readonly audit: AuditService,
  ) {}

  findAll(): Promise<Page[]> {
    return this.repo.find({ order: { updatedAt: 'DESC' } });
  }

  findAllPublic(): Promise<Page[]> {
    return this.repo.find({
      where: { status: 'published' },
      order: { updatedAt: 'DESC' },
    });
  }

  async findBySlug(slug: string, includeDrafts = false): Promise<Page> {
    // Preview (draft) reads must never be cached so editors see changes instantly.
    if (includeDrafts) {
      const page = await this.repo.findOne({ where: { slug } });
      if (!page) throw new NotFoundException(`Page "${slug}" not found`);
      return page;
    }
    return this.cache.wrap(`pages:slug:${slug}:pub`, async () => {
      const page = await this.repo.findOne({
        where: { slug, status: 'published' },
      });
      if (!page) throw new NotFoundException(`Page "${slug}" not found`);
      return page;
    });
  }

  async findById(id: string): Promise<Page> {
    const page = await this.repo.findOne({ where: { id } });
    if (!page) throw new NotFoundException(`Page ${id} not found`);
    return page;
  }

  listVersions(pageId: string): Promise<PageVersion[]> {
    return this.versions.find({
      where: { pageId },
      order: { version: 'DESC' },
      take: 50,
    });
  }

  /**
   * Restore a page to a previous version. Rather than destructively
   * overwriting history, the old snapshot's content is written as a NEW
   * version (forward-only history), the audit log records the restore, and
   * the public cache is invalidated so the rollback is visible immediately.
   */
  async restoreVersion(
    pageId: string,
    versionId: string,
    actor = 'system',
  ): Promise<Page> {
    const snapshot = await this.versions.findOne({
      where: { id: versionId, pageId },
    });
    if (!snapshot) {
      throw new NotFoundException('Version not found for this page');
    }
    const page = await this.findById(pageId);
    page.translations = snapshot.translations as Page['translations'];
    page.seo = snapshot.seo as Page['seo'];
    page.version = page.version + 1;
    const saved = await this.repo.save(page);
    await this.snapshot(saved, actor);
    await this.cache.invalidate('pages:*');
    await this.audit.record({
      actorEmail: actor,
      action: 'update',
      entityType: 'page',
      entityId: pageId,
      metadata: {
        restoredFromVersion: snapshot.version,
        newVersion: saved.version,
      },
    });
    return saved;
  }

  async create(dto: CreatePageDto, actor = 'system'): Promise<Page> {
    const scheduledAt = dto.scheduledAt ? new Date(dto.scheduledAt) : null;
    const entity = this.repo.create({
      slug: dto.slug,
      translations: dto.translations as Page['translations'],
      seo: (dto.seo ?? {}) as Page['seo'],
      status: dto.status ?? 'draft',
      publishedAt: dto.status === 'published' ? new Date() : null,
      scheduledAt,
      version: 1,
    });
    const saved = await this.repo.save(entity);
    await this.snapshot(saved, actor);
    await this.cache.invalidate('pages:*');
    await this.audit.record({
      actorEmail: actor,
      action: 'create',
      entityType: 'page',
      entityId: saved.id,
      metadata: { slug: saved.slug },
    });
    return saved;
  }

  async update(id: string, dto: UpdatePageDto, actor = 'system'): Promise<Page> {
    const existing = await this.findById(id);
    const wasPublished = existing.status === 'published';

    const next = this.repo.merge(existing, {
      ...dto,
      translations: (dto.translations ??
        existing.translations) as Page['translations'],
      seo: (dto.seo ?? existing.seo) as Page['seo'],
      scheduledAt:
        dto.scheduledAt === undefined
          ? existing.scheduledAt
          : dto.scheduledAt
            ? new Date(dto.scheduledAt)
            : null,
    });

    // Set publishedAt only on the draft -> published transition.
    if (dto.status === 'published' && !wasPublished) {
      next.publishedAt = new Date();
      next.scheduledAt = null;
    }
    next.version = existing.version + 1;

    const saved = await this.repo.save(next);
    await this.snapshot(saved, actor);
    await this.cache.invalidate('pages:*');

    const becamePublished = dto.status === 'published' && !wasPublished;
    await this.audit.record({
      actorEmail: actor,
      action: becamePublished ? 'publish' : 'update',
      entityType: 'page',
      entityId: saved.id,
      metadata: { slug: saved.slug, version: saved.version },
    });
    return saved;
  }

  async remove(id: string, actor = 'system'): Promise<{ ok: true }> {
    await this.repo.delete(id);
    await this.cache.invalidate('pages:*');
    await this.audit.record({
      actorEmail: actor,
      action: 'delete',
      entityType: 'page',
      entityId: id,
    });
    return { ok: true };
  }

  count(): Promise<number> {
    return this.repo.count();
  }

  private async snapshot(page: Page, editedBy: string): Promise<void> {
    await this.versions.save(
      this.versions.create({
        pageId: page.id,
        version: page.version,
        translations: page.translations,
        seo: page.seo,
        editedBy,
      }),
    );
  }

  /**
   * Scheduled-publish worker. Runs every 30s; promotes any draft page whose
   * scheduledAt is now in the past (the "Zamanlanmis yayin" requirement).
   * On promotion it invalidates cache so the page goes live next cache cycle.
   */
  @Interval(30_000)
  async runScheduledPublishing(): Promise<void> {
    const due = await this.repo.find({
      where: { status: 'draft', scheduledAt: LessThanOrEqual(new Date()) },
    });
    if (due.length === 0) return;
    for (const page of due) {
      page.status = 'published';
      page.publishedAt = new Date();
      page.scheduledAt = null;
      await this.repo.save(page);
      await this.audit.record({
        actorEmail: 'scheduler',
        action: 'publish',
        entityType: 'page',
        entityId: page.id,
        metadata: { slug: page.slug, scheduled: true },
      });
    }
    await this.cache.invalidate('pages:*');
    this.logger.log(`Scheduled-published ${due.length} page(s)`);
  }
}
