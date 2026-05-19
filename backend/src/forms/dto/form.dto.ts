import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

export class SubmitFormDto {
  @IsIn(['contact', 'demo'])
  formType!: 'contact' | 'demo';

  @IsString()
  @Length(2, 120)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @IsOptional()
  @MaxLength(160)
  company?: string;

  @IsString()
  @IsOptional()
  @MaxLength(40)
  phone?: string;

  @IsString()
  @IsOptional()
  @MaxLength(4000)
  message?: string;

  @IsBoolean()
  kvkkConsent!: boolean;

  @IsBoolean()
  @IsOptional()
  marketingConsent?: boolean;

  @IsString()
  @IsOptional()
  locale?: string;

  // Honeypot field — must be empty
  @IsString()
  @IsOptional()
  @MaxLength(0)
  website?: string;
}
