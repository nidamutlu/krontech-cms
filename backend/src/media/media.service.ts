import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Media } from './media.entity';

interface RegisterMediaInput {
  filename: string;
  mimeType: string;
  size: number;
  url: string;
  alt?: string;
  uploadedBy?: string;
}

@Injectable()
export class MediaService {
  constructor(@InjectRepository(Media) private readonly repo: Repository<Media>) {}

  findAll(): Promise<Media[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  register(input: RegisterMediaInput): Promise<Media> {
    const entity = this.repo.create({
      filename: input.filename,
      mimeType: input.mimeType,
      size: input.size,
      url: input.url,
      alt: input.alt ?? '',
      uploadedBy: input.uploadedBy ?? '',
    });
    return this.repo.save(entity);
  }

  async remove(id: string): Promise<{ ok: true }> {
    await this.repo.delete(id);
    return { ok: true };
  }
}
