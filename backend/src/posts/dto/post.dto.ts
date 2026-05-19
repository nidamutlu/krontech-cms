import {
  IsIn,
  IsObject,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';

export class CreatePostDto {
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  slug!: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  coverImage?: string;

  @IsString()
  @IsOptional()
  author?: string;

  @IsObject()
  translations!: Record<string, unknown>;

  @IsObject()
  @IsOptional()
  seo?: Record<string, unknown>;

  @IsIn(['draft', 'published'])
  @IsOptional()
  status?: 'draft' | 'published';
}

export class UpdatePostDto {
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  @IsOptional()
  slug?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  coverImage?: string;

  @IsString()
  @IsOptional()
  author?: string;

  @IsObject()
  @IsOptional()
  translations?: Record<string, unknown>;

  @IsObject()
  @IsOptional()
  seo?: Record<string, unknown>;

  @IsIn(['draft', 'published'])
  @IsOptional()
  status?: 'draft' | 'published';
}
