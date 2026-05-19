import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiTags,
} from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, IsUrl } from 'class-validator';
import { MediaService } from './media.service';
import { StorageService } from './storage.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { AuthedUser } from '../auth/jwt.strategy';
import { Request } from 'express';

interface MulterFile {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

const ALLOWED = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/avif',
  'image/svg+xml',
  'application/pdf',
];
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

class RegisterMediaDto {
  @IsString() filename!: string;
  @IsString() mimeType!: string;
  @IsInt() size!: number;
  @IsUrl({ require_tld: false }) url!: string;
  @IsString() @IsOptional() alt?: string;
}

@ApiTags('media')
@Controller('media')
export class MediaController {
  constructor(
    private readonly service: MediaService,
    private readonly storage: StorageService,
  ) {}

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  list() {
    return this.service.findAll();
  }

  /**
   * Real multipart upload. The file is streamed through the StorageService
   * (local disk or S3-compatible) and a reusable Media record is created so
   * the same asset can be referenced from many pages/products.
   */
  @Post('upload')
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        alt: { type: 'string' },
      },
    },
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: MulterFile,
    @Body('alt') alt: string,
    @Req() req: Request & { user: AuthedUser },
  ) {
    if (!file) throw new BadRequestException('file is required');
    if (!ALLOWED.includes(file.mimetype)) {
      throw new BadRequestException(`Unsupported type: ${file.mimetype}`);
    }
    if (file.size > MAX_BYTES) {
      throw new BadRequestException('File exceeds 10MB limit');
    }
    const stored = await this.storage.put(
      file.buffer,
      file.originalname,
      file.mimetype,
    );
    return this.service.register({
      filename: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      url: stored.url,
      alt: alt ?? '',
      uploadedBy: req.user.email,
    });
  }

  /** Register an externally-hosted asset (kept for backwards compatibility). */
  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  register(
    @Body() dto: RegisterMediaDto,
    @Req() req: Request & { user: AuthedUser },
  ) {
    return this.service.register({ ...dto, uploadedBy: req.user.email });
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
