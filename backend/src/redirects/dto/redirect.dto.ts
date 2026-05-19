import { IsBoolean, IsIn, IsOptional, IsString, Matches } from 'class-validator';

export class CreateRedirectDto {
  @IsString()
  @Matches(/^\/.*/, { message: 'fromPath must start with /' })
  fromPath!: string;

  @IsString()
  @Matches(/^(\/|https?:\/\/).*/, {
    message: 'toPath must start with / or be an absolute URL',
  })
  toPath!: string;

  @IsIn([301, 302])
  @IsOptional()
  statusCode?: 301 | 302;

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}

export class UpdateRedirectDto {
  @IsString()
  @IsOptional()
  @Matches(/^\/.*/)
  fromPath?: string;

  @IsString()
  @IsOptional()
  @Matches(/^(\/|https?:\/\/).*/)
  toPath?: string;

  @IsIn([301, 302])
  @IsOptional()
  statusCode?: 301 | 302;

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
