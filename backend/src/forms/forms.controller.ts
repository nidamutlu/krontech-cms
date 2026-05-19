import {
  Body,
  Controller,
  Delete,
  Get,
  Ip,
  Param,
  Patch,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Response as ExpressResponse } from 'express';
import { IsIn } from 'class-validator';
import { FormsService } from './forms.service';
import { SubmitFormDto } from './dto/form.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

class StatusDto {
  @IsIn(['new', 'read', 'handled'])
  status!: 'new' | 'read' | 'handled';
}

@ApiTags('forms')
@Controller('forms')
export class FormsController {
  constructor(private readonly service: FormsService) {}

  @Post('submit')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  submit(@Body() dto: SubmitFormDto, @Ip() ip: string) {
    return this.service.submit(dto, ip);
  }

  @Get('submissions')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  list() {
    return this.service.list();
  }

  @Get('submissions/export')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  async export(@Res() res: ExpressResponse) {
    const csv = await this.service.exportCsv();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="form-submissions.csv"',
    );
    res.send(csv);
  }

  @Patch('submissions/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.EDITOR)
  setStatus(@Param('id') id: string, @Body() dto: StatusDto) {
    return this.service.setStatus(id, dto.status);
  }

  @Delete('submissions/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}