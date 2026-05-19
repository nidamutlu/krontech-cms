import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { SeoMeta, Translation } from './page.entity';

/**
 * Basic-level versioning (assignment: "Versiyonlama (temel seviyede)").
 * A snapshot of a page's translatable content is written on every update,
 * so editors can see history and (manually) restore.
 */
@Entity('page_versions')
export class PageVersion {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column()
  pageId!: string;

  @Column({ type: 'int' })
  version!: number;

  @Column({ type: 'jsonb' })
  translations!: { en?: Translation; tr?: Translation };

  @Column({ type: 'jsonb' })
  seo!: { en?: SeoMeta; tr?: SeoMeta };

  @Column({ default: '' })
  editedBy!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
