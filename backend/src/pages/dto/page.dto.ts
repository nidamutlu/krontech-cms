import {
  IsArray,
  IsIn,
  IsObject,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';
import type { PageStatus } from '../page.entity';

export class CreatePageDto {
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  slug!: string;

  @IsObject()
  translations!: Record<string, unknown>;

  @IsObject()
  @IsOptional()
  seo?: Record<string, unknown>;

  @IsIn(['draft', 'published'])
  @IsOptional()
  status?: PageStatus;
}

export class UpdatePageDto {
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  @IsOptional()
  slug?: string;

  @IsObject()
  @IsOptional()
  translations?: Record<string, unknown>;

  @IsObject()
  @IsOptional()
  seo?: Record<string, unknown>;

  @IsIn(['draft', 'published'])
  @IsOptional()
  status?: PageStatus;
}
