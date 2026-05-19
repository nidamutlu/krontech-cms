import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CacheService } from '../cache/cache.service';
import { CreateProductDto, UpdateProductDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly repo: Repository<Product>,
    private readonly cache: CacheService,
  ) {}

  findAll(): Promise<Product[]> {
    return this.repo.find({ order: { order: 'ASC', updatedAt: 'DESC' } });
  }

  async findAllPublic(): Promise<Product[]> {
    return this.cache.wrap('products:public', () =>
      this.repo.find({ where: { status: 'published' }, order: { order: 'ASC', updatedAt: 'DESC' } }),
    );
  }

  async findBySlug(slug: string, includeDrafts = false): Promise<Product> {
    if (includeDrafts) {
      const product = await this.repo.findOne({ where: { slug } });
      if (!product) throw new NotFoundException(`Product "${slug}" not found`);
      return product;
    }
    return this.cache.wrap(`products:slug:${slug}`, async () => {
      const product = await this.repo.findOne({ where: { slug, status: 'published' } });
      if (!product) throw new NotFoundException(`Product "${slug}" not found`);
      return product;
    });
  }

  async findById(id: string): Promise<Product> {
    const product = await this.repo.findOne({ where: { id } });
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  async create(dto: CreateProductDto): Promise<Product> {
    const entity = this.repo.create({
      slug: dto.slug,
      category: dto.category ?? '',
      iconKey: dto.iconKey ?? '',
      heroImage: dto.heroImage ?? '',
      translations: dto.translations as Product['translations'],
      seo: (dto.seo ?? {}) as Product['seo'],
      status: dto.status ?? 'draft',
      order: dto.order ?? 0,
    });
    const saved = await this.repo.save(entity);
    await this.cache.invalidate('products:*');
    return saved;
  }

  async update(id: string, dto: UpdateProductDto): Promise<Product> {
    const existing = await this.findById(id);
    const next = this.repo.merge(existing, {
      ...dto,
      translations: (dto.translations ?? existing.translations) as Product['translations'],
      seo: (dto.seo ?? existing.seo) as Product['seo'],
    });
    const saved = await this.repo.save(next);
    await this.cache.invalidate('products:*');
    return saved;
  }

  async remove(id: string): Promise<{ ok: true }> {
    await this.repo.delete(id);
    await this.cache.invalidate('products:*');
    return { ok: true };
  }

  count(): Promise<number> {
    return this.repo.count();
  }
}
