import { Injectable, Logger } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join, extname } from 'path';
import { randomUUID } from 'crypto';

export interface StoredObject {
  url: string;
  key: string;
}

/**
 * Pluggable storage. Default driver = local disk (works out of the box with
 * docker compose). If S3_* env vars are present the S3-compatible driver is
 * used instead (assignment "Onerilen: S3 uyumlu obje depolama"). The public
 * API is identical so swapping drivers needs no controller/service changes.
 */
@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly driver: 'local' | 's3';
  private readonly localDir = process.env.UPLOAD_DIR ?? '/app/uploads';
  private readonly publicBase =
    process.env.UPLOAD_PUBLIC_URL ?? 'http://localhost:4000/uploads';

  constructor() {
    this.driver = process.env.S3_ENDPOINT ? 's3' : 'local';
    this.logger.log(`Storage driver: ${this.driver}`);
  }

  async put(
    buffer: Buffer,
    originalName: string,
    mimeType: string,
  ): Promise<StoredObject> {
    const ext = extname(originalName) || this.extFromMime(mimeType);
    const key = `${new Date().getFullYear()}/${randomUUID()}${ext}`;

    if (this.driver === 's3') {
      return this.putS3(buffer, key, mimeType);
    }
    const dest = join(this.localDir, key);
    await fs.mkdir(join(this.localDir, key, '..'), { recursive: true });
    await fs.writeFile(dest, buffer);
    return { url: `${this.publicBase}/${key}`, key };
  }

  /**
   * S3 driver. Implemented with a lazy require so the AWS SDK is optional and
   * the project still boots with the local driver if it isn't installed.
   */
  private async putS3(
    buffer: Buffer,
    key: string,
    mimeType: string,
  ): Promise<StoredObject> {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3') as typeof import('@aws-sdk/client-s3');
    const client = new S3Client({
      endpoint: process.env.S3_ENDPOINT,
      region: process.env.S3_REGION ?? 'us-east-1',
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY ?? '',
        secretAccessKey: process.env.S3_SECRET_KEY ?? '',
      },
    });
    const bucket = process.env.S3_BUCKET ?? 'krontech-media';
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: mimeType,
      }),
    );
    const base =
      process.env.S3_PUBLIC_URL ?? `${process.env.S3_ENDPOINT}/${bucket}`;
    return { url: `${base}/${key}`, key };
  }

  private extFromMime(mime: string): string {
    const map: Record<string, string> = {
      'image/png': '.png',
      'image/jpeg': '.jpg',
      'image/webp': '.webp',
      'image/avif': '.avif',
      'image/svg+xml': '.svg',
      'application/pdf': '.pdf',
    };
    return map[mime] ?? '';
  }
}
