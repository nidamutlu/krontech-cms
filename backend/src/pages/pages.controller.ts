import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { PagesService } from './pages.service';
import { CreatePageDto, UpdatePageDto } from './dto/page.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { AuthedUser } from '../auth/jwt.strategy';

@ApiTags('pages')
@Controller('pages')
export class PagesController {
  constructor(private readonly service: PagesService) {}

  @Get()
  list(@Query('all') all?: string) {
    return all === 'true' ? this.service.findAll() : this.service.findAllPublic();
  }

  @Get(':slug')
  bySlug(@Param('slug') slug: string, @Query('preview') preview?: string) {
    return this.service.findBySlug(slug, preview === 'true');
  }

  @Get(':id/versions')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  versions(@Param('id') id: string) {
    return this.service.listVersions(id);
  }

  @Post(':id/versions/:versionId/restore')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  restore(
    @Param('id') id: string,
    @Param('versionId') versionId: string,
    @Req() req: Request & { user: AuthedUser },
  ) {
    return this.service.restoreVersion(id, versionId, req.user.email);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  create(
    @Body() dto: CreatePageDto,
    @Req() req: Request & { user: AuthedUser },
  ) {
    return this.service.create(dto, req.user.email);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePageDto,
    @Req() req: Request & { user: AuthedUser },
  ) {
    return this.service.update(id, dto, req.user.email);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(
    @Param('id') id: string,
    @Req() req: Request & { user: AuthedUser },
  ) {
    return this.service.remove(id, req.user.email);
  }
}
