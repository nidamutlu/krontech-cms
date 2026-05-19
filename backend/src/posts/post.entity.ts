import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { SeoMeta } from '../pages/page.entity';

export interface PostTranslation {
  title: string;
  excerpt: string;
  body: string; // HTML / Markdown rendered HTML
  readingTime?: number;
}

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column()
  slug!: string;

  @Column({ default: 'Blog' })
  category!: string;

  @Column({ default: '' })
  coverImage!: string;

  @Column({ default: 'Kron Team' })
  author!: string;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  translations!: { en?: PostTranslation; tr?: PostTranslation };

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  seo!: { en?: SeoMeta; tr?: SeoMeta };

  @Column({ type: 'varchar', default: 'draft' })
  status!: 'draft' | 'published';

  @Column({ type: 'timestamptz', nullable: true })
  publishedAt!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
