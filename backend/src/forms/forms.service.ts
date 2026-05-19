import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FormSubmission } from './form-submission.entity';
import { SubmitFormDto } from './dto/form.dto';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class FormsService {
  private readonly logger = new Logger(FormsService.name);

  constructor(
    @InjectRepository(FormSubmission)
    private readonly repo: Repository<FormSubmission>,
    private readonly audit: AuditService,
  ) {}

  async submit(
    dto: SubmitFormDto,
    ip: string,
  ): Promise<{ ok: true; id: string }> {
    if (dto.website && dto.website.length > 0) {
      // Honeypot triggered - pretend success but discard.
      return { ok: true, id: 'discarded' };
    }
    if (!dto.kvkkConsent) {
      throw new BadRequestException('KVKK consent is required');
    }
    const entity = this.repo.create({
      formType: dto.formType,
      name: dto.name,
      email: dto.email,
      company: dto.company ?? '',
      phone: dto.phone ?? '',
      message: dto.message ?? '',
      kvkkConsent: dto.kvkkConsent,
      marketingConsent: dto.marketingConsent ?? false,
      locale: dto.locale ?? 'en',
      ip,
      status: 'new',
    });
    const saved = await this.repo.save(entity);
    await this.audit.record({
      actorEmail: dto.email,
      action: 'create',
      entityType: 'form_submission',
      entityId: saved.id,
      metadata: { formType: saved.formType },
    });
    // Fire-and-forget outbound webhook (e.g. CRM / Slack / Zapier).
    void this.dispatchWebhook(saved);
    return { ok: true, id: saved.id };
  }

  list(): Promise<FormSubmission[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async setStatus(
    id: string,
    status: FormSubmission['status'],
  ): Promise<FormSubmission> {
    await this.repo.update(id, { status });
    const found = await this.repo.findOne({ where: { id } });
    if (!found) throw new BadRequestException('Not found');
    return found;
  }

  async remove(id: string): Promise<{ ok: true; id: string }> {
    const found = await this.repo.findOne({ where: { id } });
    if (!found) throw new BadRequestException('Not found');
    await this.repo.delete(id);
    return { ok: true, id };
  }

  count(): Promise<number> {
    return this.repo.count();
  }

  /** Export every submission as a CSV string (assignment: "Export"). */
  async exportCsv(): Promise<string> {
    const rows = await this.list();
    const header = [
      'id',
      'formType',
      'name',
      'email',
      'company',
      'phone',
      'message',
      'kvkkConsent',
      'marketingConsent',
      'locale',
      'status',
      'createdAt',
    ];
    const esc = (v: unknown): string => {
      const s = String(v ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = rows.map((r) =>
      [
        r.id,
        r.formType,
        r.name,
        r.email,
        r.company,
        r.phone,
        r.message,
        r.kvkkConsent,
        r.marketingConsent,
        r.locale,
        r.status,
        r.createdAt.toISOString(),
      ]
        .map(esc)
        .join(','),
    );
    return [header.join(','), ...lines].join('\n');
  }

  /**
   * Webhook dispatch (assignment: "Export veya webhook"). Non-blocking; a
   * failed webhook never fails the user's form submission.
   */
  private async dispatchWebhook(submission: FormSubmission): Promise<void> {
    const url = process.env.FORM_WEBHOOK_URL;
    if (!url) return;
    try {
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'form.submitted',
          data: {
            id: submission.id,
            formType: submission.formType,
            name: submission.name,
            email: submission.email,
            company: submission.company,
            locale: submission.locale,
            createdAt: submission.createdAt,
          },
        }),
      });
    } catch (e) {
      this.logger.warn(`Webhook dispatch failed: ${(e as Error).message}`);
    }
  }
}
