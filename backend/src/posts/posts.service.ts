import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './post.entity';
import { CacheService } from '../cache/cache.service';
import { CreatePostDto, UpdatePostDto } from './dto/post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post) private readonly repo: Repository<Post>,
    private readonly cache: CacheService,
  ) {}

  findAll(): Promise<Post[]> {
    return this.repo.find({ order: { publishedAt: 'DESC', updatedAt: 'DESC' } });
  }

  async findAllPublic(): Promise<Post[]> {
    return this.cache.wrap('posts:public', () =>
      this.repo.find({
        where: { status: 'published' },
        order: { publishedAt: 'DESC', updatedAt: 'DESC' },
      }),
    );
  }

  async findBySlug(slug: string, includeDrafts = false): Promise<Post> {
    // Preview reads must bypass cache and the published filter so editors
    // can view drafts via ?preview=true (consistent with Pages).
    if (includeDrafts) {
      const post = await this.repo.findOne({ where: { slug } });
      if (!post) throw new NotFoundException(`Post "${slug}" not found`);
      return post;
    }
    return this.cache.wrap(`posts:slug:${slug}`, async () => {
      const post = await this.repo.findOne({ where: { slug, status: 'published' } });
      if (!post) throw new NotFoundException(`Post "${slug}" not found`);
      return post;
    });
  }

  async findById(id: string): Promise<Post> {
    const post = await this.repo.findOne({ where: { id } });
    if (!post) throw new NotFoundException(`Post ${id} not found`);
    return post;
  }

  async create(dto: CreatePostDto): Promise<Post> {
    const entity = this.repo.create({
      slug: dto.slug,
      category: dto.category ?? 'Blog',
      coverImage: dto.coverImage ?? '',
      author: dto.author ?? 'Kron Team',
      translations: dto.translations as Post['translations'],
      seo: (dto.seo ?? {}) as Post['seo'],
      status: dto.status ?? 'draft',
      publishedAt: dto.status === 'published' ? new Date() : null,
    });
    const saved = await this.repo.save(entity);
    await this.cache.invalidate('posts:*');
    return saved;
  }

  async update(id: string, dto: UpdatePostDto): Promise<Post> {
    const existing = await this.findById(id);
    const next = this.repo.merge(existing, {
      ...dto,
      translations: (dto.translations ?? existing.translations) as Post['translations'],
      seo: (dto.seo ?? existing.seo) as Post['seo'],
    });
    if (dto.status === 'published' && existing.status !== 'published') {
      next.publishedAt = new Date();
    }
    const saved = await this.repo.save(next);
    await this.cache.invalidate('posts:*');
    return saved;
  }

  async remove(id: string): Promise<{ ok: true }> {
    await this.repo.delete(id);
    await this.cache.invalidate('posts:*');
    return { ok: true };
  }

  count(): Promise<number> {
    return this.repo.count();
  }
}
