import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export type ContentBlock =
  | { type: 'hero'; eyebrow?: string; title: string; subtitle?: string; cta?: { label: string; href: string }; backgroundImage?: string }
  | { type: 'features'; title: string; items: { title: string; description: string; icon?: string }[] }
  | { type: 'stats'; title?: string; items: { label: string; value: string }[] }
  | { type: 'faq'; title: string; items: { question: string; answer: string }[] }
  | { type: 'cta'; title: string; description?: string; cta: { label: string; href: string } }
  | { type: 'richText'; html: string };

export interface Translation {
  title: string;
  description?: string;
  blocks: ContentBlock[];
}

export interface SeoMeta {
  metaTitle?: string;
  metaDescription?: string;
  canonical?: string;
  ogImage?: string;
  noindex?: boolean;
  keywords?: string[];
  structuredData?: Record<string, unknown>;
}

export type PageStatus = 'draft' | 'published';

@Entity('pages')
export class Page {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column()
  slug!: string;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  translations!: { en?: Translation; tr?: Translation };

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  seo!: { en?: SeoMeta; tr?: SeoMeta };

  @Column({ type: 'varchar', default: 'draft' })
  status!: PageStatus;

  @Column({ type: 'timestamptz', nullable: true })
  publishedAt!: Date | null;

  /**
   * When set and in the future, a scheduler promotes the page to
   * `published` automatically once this timestamp passes.
   */
  @Column({ type: 'timestamptz', nullable: true })
  scheduledAt!: Date | null;

  @Column({ type: 'int', default: 1 })
  version!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
