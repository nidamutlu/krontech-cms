import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditAction, AuditLog } from './audit-log.entity';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(
    @InjectRepository(AuditLog) private readonly repo: Repository<AuditLog>,
  ) {}

  async record(params: {
    actorEmail: string;
    action: AuditAction;
    entityType: string;
    entityId?: string;
    metadata?: Record<string, unknown>;
  }): Promise<void> {
    try {
      await this.repo.save(
        this.repo.create({
          actorEmail: params.actorEmail,
          action: params.action,
          entityType: params.entityType,
          entityId: params.entityId ?? '',
          metadata: params.metadata ?? {},
        }),
      );
    } catch (e) {
      // Audit logging must never break the primary operation.
      this.logger.warn(`Failed to write audit log: ${(e as Error).message}`);
    }
  }

  list(limit = 200): Promise<AuditLog[]> {
    return this.repo.find({ order: { createdAt: 'DESC' }, take: limit });
  }
}
