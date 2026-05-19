import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { ContentBlock, SeoMeta } from '../pages/page.entity';

export interface ProductTranslation {
  name: string;
  tagline: string;
  shortDescription: string;
  features: string[];
  blocks?: ContentBlock[];
}

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column()
  slug!: string;

  @Column({ default: '' })
  category!: string;

  @Column({ default: '' })
  iconKey!: string;

  @Column({ default: '' })
  heroImage!: string;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  translations!: { en?: ProductTranslation; tr?: ProductTranslation };

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  seo!: { en?: SeoMeta; tr?: SeoMeta };

  @Column({ type: 'varchar', default: 'draft' })
  status!: 'draft' | 'published';

  @Column({ type: 'int', default: 0 })
  order!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
