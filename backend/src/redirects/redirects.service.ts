import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Redirect } from './redirect.entity';
import { CacheService } from '../cache/cache.service';
import { CreateRedirectDto, UpdateRedirectDto } from './dto/redirect.dto';

@Injectable()
export class RedirectsService {
  constructor(
    @InjectRepository(Redirect) private readonly repo: Repository<Redirect>,
    private readonly cache: CacheService,
  ) {}

  findAll(): Promise<Redirect[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  /**
   * Public lookup used by the Next.js middleware on every request, so it is
   * cached aggressively and only invalidated when redirects change.
   */
  async findActiveMap(): Promise<Record<string, { to: string; code: number }>> {
    return this.cache.wrap('redirects:map', async () => {
      const rows = await this.repo.find({ where: { active: true } });
      const map: Record<string, { to: string; code: number }> = {};
      for (const r of rows) {
        map[r.fromPath] = { to: r.toPath, code: r.statusCode };
      }
      return map;
    });
  }

  async create(dto: CreateRedirectDto): Promise<Redirect> {
    const entity = this.repo.create({
      fromPath: dto.fromPath,
      toPath: dto.toPath,
      statusCode: dto.statusCode ?? 301,
      active: dto.active ?? true,
    });
    const saved = await this.repo.save(entity);
    await this.cache.invalidate('redirects:*');
    return saved;
  }

  async update(id: string, dto: UpdateRedirectDto): Promise<Redirect> {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) throw new NotFoundException('Redirect not found');
    const saved = await this.repo.save(this.repo.merge(existing, dto));
    await this.cache.invalidate('redirects:*');
    return saved;
  }

  async remove(id: string): Promise<{ ok: true }> {
    await this.repo.delete(id);
    await this.cache.invalidate('redirects:*');
    return { ok: true };
  }
}
