import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FormSubmission } from './form-submission.entity';
import { SubmitFormDto } from './dto/form.dto';

@Injectable()
export class FormsService {
  constructor(
      @InjectRepository(FormSubmission) private readonly repo: Repository<FormSubmission>,
  ) {}

  async submit(dto: SubmitFormDto, ip: string): Promise<{ ok: true; id: string }> {
    if (dto.website && dto.website.length > 0) {
      // Honeypot triggered — pretend success but discard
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
    return { ok: true, id: saved.id };
  }

  list(): Promise<FormSubmission[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async setStatus(id: string, status: FormSubmission['status']): Promise<FormSubmission> {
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
}