import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { SeoMeta, Translation } from './page.entity';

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
