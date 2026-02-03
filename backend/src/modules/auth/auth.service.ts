import { Injectable, OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'crypto';
import { JwtPayload, User } from '@/framework/interfaces';
import { StorageService } from '@/framework/storage/storage.service';
import { LoginDto } from './dto';
import { UserLoginResponse } from './model';

const DEFAULT_USERS: User[] = [
  {
    id: '53369ad2-8f8a-440a-aeb1-c7d35129399f',
    email: 'demo@example.com',
    name: 'Demo User',
  },
  {
    id: '9e9e845b-97d9-447a-953e-0840ed96b783',
    email: 'admin@example.com',
    name: 'Admin User',
  },
  {
    id: 'c0fa3d0d-1f61-4335-a2d9-797a6be4be09',
    email: 'test@example.com',
    name: 'Test User',
  },
];

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    private readonly jwtService: JwtService,
    private readonly storage: StorageService,
  ) {}

  onModuleInit(): void {
    for (const u of DEFAULT_USERS) {
      const existing = this.storage.findUserByEmail(u.email);
      if (!existing) {
        this.storage.saveUser(u);
      } else if (existing.id !== u.id) {
        this.storage.removeUser(existing.id);
        this.storage.saveUser(u);
      }
    }
  }

  login(dto: LoginDto): UserLoginResponse {
    let user = this.storage.findUserByEmail(dto.email);
    console.log(user);
    if (!user) {
      const name = dto.email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      user = { id: randomUUID(), email: dto.email, name };
      this.storage.saveUser(user);
    }
    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      name: user.name,
    });
    return new UserLoginResponse(user, accessToken);
  }

  validateUser(payload: JwtPayload): User | null {
    if (!payload.sub || !payload.email) {
      return null;
    }

    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
    };
  }

  decodeToken(token: string): JwtPayload | null {
    try {
      return this.jwtService.decode(token);
    } catch {
      return null;
    }
  }
}
