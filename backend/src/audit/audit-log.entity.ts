import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

export type AuditAction = 'create' | 'update' | 'delete' | 'publish' | 'unpublish' | 'login';

/**
 * Basic-level audit log
 */
@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column()
  actorEmail!: string;

  @Column({ type: 'varchar' })
  action!: AuditAction;

  @Index()
  @Column()
  entityType!: string;

  @Column({ default: '' })
  entityId!: string;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  metadata!: Record<string, unknown>;

  @CreateDateColumn()
  createdAt!: Date;
}
