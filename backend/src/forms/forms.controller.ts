import {
  Body,
  Controller,
  Delete,
  Get,
  Ip,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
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