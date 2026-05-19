import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Manages 301/302 redirects so the legacy krontech.com URL structure can be
 * preserved during migration (assignment: "Mevcut URL yapisi korunarak gecis"
 * / "Redirect yonetimi" / "SEO kaybi nasil minimize edilecek").
 */
@Entity('redirects')
export class Redirect {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index({ unique: true })
  @Column()
  fromPath!: string;

  @Column()
  toPath!: string;

  @Column({ type: 'int', default: 301 })
  statusCode!: 301 | 302;

  @Column({ default: true })
  active!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
