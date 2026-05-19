import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from './page.entity';
import { CacheService } from '../cache/cache.service';
import { CreatePageDto, UpdatePageDto } from './dto/page.dto';

@Injectable()
export class PagesService {
  constructor(
    @InjectRepository(Page) private readonly repo: Repository<Page>,
    private readonly cache: CacheService,
  ) {}

  findAll(): Promise<Page[]> {
    return this.repo.find({ order: { updatedAt: 'DESC' } });
  }

  findAllPublic(): Promise<Page[]> {
    return this.repo.find({ where: { status: 'published' }, order: { updatedAt: 'DESC' } });
  }

  async findBySlug(slug: string, includeDrafts = false): Promise<Page> {
    const cacheKey = `pages:slug:${slug}:${includeDrafts ? 'draft' : 'pub'}`;
    return this.cache.wrap(cacheKey, async () => {
      const where = includeDrafts ? { slug } : { slug, status: 'published' as const };
      const page = await this.repo.findOne({ where });
      if (!page) throw new NotFoundException(`Page "${slug}" not found`);
      return page;
    });
  }

  async findById(id: string): Promise<Page> {
    const page = await this.repo.findOne({ where: { id } });
    if (!page) throw new NotFoundException(`Page ${id} not found`);
    return page;
  }

  async create(dto: CreatePageDto): Promise<Page> {
    const entity = this.repo.create({
      slug: dto.slug,
      translations: dto.translations as Page['translations'],
      seo: (dto.seo ?? {}) as Page['seo'],
      status: dto.status ?? 'draft',
      publishedAt: dto.status === 'published' ? new Date() : null,
    });
    const saved = await this.repo.save(entity);
    await this.cache.invalidate('pages:*');
    return saved;
  }

  async update(id: string, dto: UpdatePageDto): Promise<Page> {
    const existing = await this.findById(id);
    const next = this.repo.merge(existing, {
      ...dto,
      translations: (dto.translations ?? existing.translations) as Page['translations'],
      seo: (dto.seo ?? existing.seo) as Page['seo'],
    });
    if (dto.status === 'published' && existing.status !== 'published') {
      next.publishedAt = new Date();
    }
    const saved = await this.repo.save(next);
    await this.cache.invalidate('pages:*');
    return saved;
  }

  async remove(id: string): Promise<{ ok: true }> {
    await this.repo.delete(id);
    await this.cache.invalidate('pages:*');
    return { ok: true };
  }

  async count(): Promise<number> {
    return this.repo.count();
  }
}
