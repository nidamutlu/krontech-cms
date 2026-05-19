import { Test, TestingModule } from '@nestjs/testing';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { Role } from '../common/enums/role.enum';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: jest.Mocked<UsersService>;

  beforeEach(async () => {
    const usersMock = {
      findByEmail: jest.fn(),
      validatePassword: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      imports: [JwtModule.register({ secret: 'test-secret', signOptions: { expiresIn: '1h' } })],
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersMock },
      ],
    }).compile();

    service = module.get(AuthService);
    usersService = module.get(UsersService) as unknown as jest.Mocked<UsersService>;
  });

  it('throws on unknown email', async () => {
    usersService.findByEmail.mockResolvedValue(null);
    await expect(service.login('nobody@x.com', 'xxx')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('throws on bad password', async () => {
    usersService.findByEmail.mockResolvedValue({
      id: 'u1', email: 'a@b.c', name: 'A', role: Role.ADMIN, passwordHash: 'h',
      createdAt: new Date(), updatedAt: new Date(),
    });
    usersService.validatePassword.mockResolvedValue(false);
    await expect(service.login('a@b.c', 'wrong')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('returns token and user on success', async () => {
    usersService.findByEmail.mockResolvedValue({
      id: 'u1', email: 'a@b.c', name: 'A', role: Role.ADMIN, passwordHash: 'h',
      createdAt: new Date(), updatedAt: new Date(),
    });
    usersService.validatePassword.mockResolvedValue(true);
    const result = await service.login('a@b.c', 'right');
    expect(result.access_token).toEqual(expect.any(String));
    expect(result.user.email).toBe('a@b.c');
    expect(result.user.role).toBe(Role.ADMIN);
  });
});
