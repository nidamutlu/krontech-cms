import {
  IsIn,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  slug!: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  iconKey?: string;

  @IsString()
  @IsOptional()
  heroImage?: string;

  @IsObject()
  translations!: Record<string, unknown>;

  @IsObject()
  @IsOptional()
  seo?: Record<string, unknown>;

  @IsIn(['draft', 'published'])
  @IsOptional()
  status?: 'draft' | 'published';

  @IsInt()
  @IsOptional()
  order?: number;
}

export class UpdateProductDto {
  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  @IsOptional()
  slug?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  iconKey?: string;

  @IsString()
  @IsOptional()
  heroImage?: string;

  @IsObject()
  @IsOptional()
  translations?: Record<string, unknown>;

  @IsObject()
  @IsOptional()
  seo?: Record<string, unknown>;

  @IsIn(['draft', 'published'])
  @IsOptional()
  status?: 'draft' | 'published';

  @IsInt()
  @IsOptional()
  order?: number;
}
