import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './user.entity';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly repo: Repository<User>,
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return this.repo.findOne({ where: { id } });
  }

  async create(params: { email: string; password: string; name: string; role: Role }): Promise<User> {
    const passwordHash = await bcrypt.hash(params.password, 10);
    const entity = this.repo.create({
      email: params.email,
      name: params.name,
      role: params.role,
      passwordHash,
    });
    return this.repo.save(entity);
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash);
  }

  count(): Promise<number> {
    return this.repo.count();
  }
}
